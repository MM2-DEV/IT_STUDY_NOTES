---
description: Next.js notes on Validation, Errors and Cookies: Input Validation and Error Handling, Reading and Setting Cookies.
updated: 2026-11-24
layout: concepts
---

### Input Validation and Error Handling {#input-validation-and-error-handling}

**Treat every request body as untrusted: parse it inside `try`/`catch`, check each field's type and rules on the server, and return a clear JSON error with the right status code — 400 for a malformed request, 401/403 for authentication and permission, 404 for a missing resource, 422 for invalid fields, and 500 (without internal details) for unexpected errors.**

```ts tab="POST handler"
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body must be JSON" }, { status: 400 });
  }

  const { name, price } = (body ?? {}) as { name?: unknown; price?: unknown };
  const errors: Record<string, string> = {};
  if (typeof name !== "string" || name.trim().length < 2)
    errors.name = "Name needs at least 2 characters";
  if (typeof price !== "number" || price <= 0)
    errors.price = "Price must be a positive number";
  if (Object.keys(errors).length > 0)
    return NextResponse.json({ errors }, { status: 422 });

  const product = {
    id: products.length + 1,
    name: (name as string).trim(),
    price: price as number
  };
  products.push(product);
  return NextResponse.json(product, { status: 201 });
}
```

```text tab="curl"
$ POST /api/products {"name":"Ink","price":80}
{"id":3,"name":"Ink","price":80} (201)
$ POST /api/products {"name":"X","price":-5}
{"errors":{"name":"Name needs at least 2 characters","price":"Price must be a positive number"}} (422)
$ POST /api/products not-json
{"error":"Body must be JSON"} (400)
```

1. **Client validation is for user experience; server validation is for security** — a request can be sent with `curl`, skipping the form. Schema libraries do the same checks declaratively.
2. **Keep handlers thin:** move business logic and database code into `lib/` functions shared by Route Handlers, Server Actions and Server Components.
3. **Authentication:** read the session cookie or `Authorization` header at the start of the handler and return 401/403 before doing any work.
4. **CORS:** a Route Handler called from another origin must return `Access-Control-Allow-Origin` (and answer `OPTIONS` preflight requests); same-origin calls need nothing.
5. **Runtime:** Route Handlers run on the Node.js runtime by default; in Next.js 16.4 `export const runtime = "edge"` is **deprecated**.

### Reading and Setting Cookies {#reading-and-setting-cookies}

**On the server, `cookies()` from `next/headers` reads the request's cookies in Server Components, Route Handlers and Server Actions, and can set or delete cookies in Route Handlers and Server Actions (not while rendering a page); it is `async` since Next.js 15.**

```ts tab="route.ts"
// app/api/theme/route.ts
import { cookies } from "next/headers";

export async function GET() {
  const theme = (await cookies()).get("theme")?.value ?? "light";
  return Response.json({ theme });
}

export async function POST() {
  (await cookies()).set("theme", "dark", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
  return Response.json({ saved: "dark" });
}
```

```text tab="curl"
$ POST /api/theme
set-cookie: theme=dark; Path=/; Expires=Wed, 23 Dec 2026 18:43:33 GMT; Max-Age=2592000; HttpOnly; SameSite=lax
{"saved":"dark"}
$ GET /api/theme (with the cookie)
{"theme":"dark"}
```

Use `httpOnly` (JavaScript cannot read it), `secure` (HTTPS only, in production) and `sameSite` for session cookies.

## Interview Questions {#interview-questions}

#### How do you validate input and handle errors in a Route Handler?

**Treat every request body as untrusted: parse it inside `try`/`catch`, check each field's type and rules on the server, and return a clear JSON error with the right status code — 400 for a malformed request, 401/403 for authentication and permission, 404 for a missing resource, 422 for invalid fields, and 500 (without internal details) for unexpected errors.**

Explained above: [Input Validation and Error Handling](#input-validation-and-error-handling)

#### How do you read and set cookies?

**On the server, `cookies()` from `next/headers` reads the request's cookies in Server Components, Route Handlers and Server Actions, and can set or delete cookies in Route Handlers and Server Actions (not while rendering a page); it is `async` since Next.js 15.**

Explained above: [Reading and Setting Cookies](#reading-and-setting-cookies)

## References {#references}

- [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) and [route.js](https://nextjs.org/docs/app/api-reference/file-conventions/route) — Next.js documentation, accessed 2026-11-24
- [cookies](https://nextjs.org/docs/app/api-reference/functions/cookies) — Next.js documentation, accessed 2026-11-24
- [Mutating Data (Server Functions)](https://nextjs.org/docs/app/getting-started/mutating-data) — Next.js documentation, accessed 2026-11-24
- [runtime](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/runtime) — Next.js documentation (Edge Runtime deprecated), accessed 2026-11-24
- ['use server'](https://react.dev/reference/rsc/use-server) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
