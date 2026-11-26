---
description: Next.js notes on Protecting Routes and Data: Protecting a Route.
updated: 2026-11-24
layout: concepts
---

### Protecting a Route {#protecting-a-route}

**Use two layers: an optional Proxy (`proxy.ts`, formerly Middleware) that reads only the session cookie and redirects anonymous users early, and a server-side check in a Data Access Layer that every page, Server Action and Route Handler goes through before touching data. Proxy alone is not enough — it is an optimistic check, and it does not protect Server Actions, Route Handlers or data reached by other paths.**

```ts tab="proxy.ts"
// proxy.ts — an optimistic check: no valid session cookie → redirect to /login
import { NextRequest, NextResponse } from "next/server";
import { decode } from "./lib/session";

export function proxy(request: NextRequest) {
  const session = decode(request.cookies.get("session")?.value);
  if (!session) return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/account/:path*"] };
```

```ts tab="lib/dal.ts"
// lib/dal.ts — Data Access Layer: every data read checks the session here
import { redirect } from "next/navigation";
import { getSession } from "./session";

const orders = [
  { id: 1, userId: 1, total: 450 },
  { id: 2, userId: 2, total: 990 },
];

export async function verifySession() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

export async function getOrder(id: number) {
  const session = await getSession();
  if (!session) return { status: 401 as const };
  const order = orders.find((o) => o.id === id);
  if (!order) return { status: 404 as const };
  if (order.userId !== session.userId && session.role !== "admin")
    return { status: 403 as const };                     // not yours
  return {
    status: 200 as const,
    order
  };
}
```

```tsx tab="admin/page.tsx"
// app/account/admin/page.tsx
import { notFound } from "next/navigation";
import { verifySession } from "../../../lib/dal";

export default async function Page() {
  const session = await verifySession();
  if (session.role !== "admin") notFound();             // hide admin pages from other roles
  return <p>Admin panel</p>;
}
```

```text tab="curl"
1. GET /account (no cookie)            → 307 http://localhost:3411/login
2. POST /api/login user@example.com    → {"loggedIn":"user@example.com"}
   cookie flags: HttpOnly=yes
3. GET /account                        → <p>Account of user 1 (user)</p>
4. GET /account/admin (role user)      → 404
5. GET /api/orders/1 (own order)       → {"id":1,"userId":1,"total":450}
6. GET /api/orders/2 (another user's)  → {"error":403} (403)
7. forged cookie (role changed to admin): /api/orders/2 → {"error":401} (401); /account → 307 http://localhost:3411/login
```

1. **Role-based access control (RBAC):** store the role in the session, check it on the server for every admin page, action and API (step 4); the UI hiding a button is not a security check.
2. **A user typing an admin URL** gets a 404 or 403 from the server check, whatever the client shows.
3. **Another user's data** (insecure direct object reference): always check ownership, not only login (step 6).
4. **Layouts are not a safe place for the only check:** they do not re-render on client navigation; check close to the data instead.

## Interview Questions {#interview-questions}

#### How do you protect a route like /dashboard? Is Proxy (Middleware) enough?

**Use two layers: an optional Proxy (`proxy.ts`, formerly Middleware) that reads only the session cookie and redirects anonymous users early, and a server-side check in a Data Access Layer that every page, Server Action and Route Handler goes through before touching data. Proxy alone is not enough — it is an optimistic check, and it does not protect Server Actions, Route Handlers or data reached by other paths.**

Explained above: [Protecting a Route](#protecting-a-route)

## References {#references}

- [Authentication](https://nextjs.org/docs/app/guides/authentication) — Next.js documentation (sessions, cookies, Proxy optimistic checks, Data Access Layer), accessed 2026-11-24
- [Data Security](https://nextjs.org/docs/app/guides/data-security) — Next.js documentation (Server Action origin check, CSRF), accessed 2026-11-24
- [proxy.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
