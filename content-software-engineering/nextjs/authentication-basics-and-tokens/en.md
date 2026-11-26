---
description: Next.js notes on Authentication Basics and Tokens: Authentication in the App Router.
updated: 2026-11-24
layout: concepts
---

### Authentication in the App Router {#authentication-in-the-app-router}

**Authentication checks who the user is (login); authorisation checks what that user may do (roles, ownership). In the App Router, a login Server Action or Route Handler verifies the credentials and stores a signed or encrypted session in an `HttpOnly` cookie; every server-side data access then reads that cookie and checks the user's permissions before returning data.**

```ts
// lib/session.ts — a signed, HttpOnly session cookie (server only)
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export type Session = { userId: number; role: "user" | "admin"; exp: number };
const SECRET = process.env.SESSION_SECRET!;              // never NEXT_PUBLIC_
const sign = (data: string) =>
  createHmac("sha256", SECRET).update(data).digest("base64url");

export function encode(session: Session) {
  const data = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function decode(token: string | undefined): Session | null {
  const [data, sig] = token?.split(".") ?? [];
  if (!data || !sig) return null;
  const expected = Buffer.from(sign(data));
  if (expected.length !== sig.length || !timingSafeEqual(expected, Buffer.from(sig)))
    return null;                                         // tampered
  const session = JSON.parse(Buffer.from(data, "base64url").toString()) as Session;
  return session.exp > Date.now() ? session : null;     // expired
}

export async function createSession(userId: number, role: Session["role"]) {
  const exp = Date.now() + 60 * 60 * 1000;               // 1 hour
  (await cookies()).set("session", encode({ userId, role, exp }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(exp),
  });
}

export async function getSession() {
  return decode((await cookies()).get("session")?.value);
}
```

1. **JWT** (JSON Web Token) is the standard format of the same idea: `header.payload.signature`, base64url-encoded and signed, so the server can trust the payload without a database lookup (a **stateless** session). The payload is only encoded, not encrypted — never put secrets in it.
2. **Database sessions** store a random session ID in the cookie and the data on the server; they can be revoked instantly.
3. **Store tokens in `HttpOnly`, `Secure`, `SameSite` cookies, not `localStorage`:** JavaScript (and therefore an XSS attack) cannot read an `HttpOnly` cookie, while anything in `localStorage` can be stolen by injected script.
4. **Access vs refresh token:** an access token is short-lived (minutes) and sent with each request; a refresh token is long-lived, stored more securely, and used only to get a new access token.
5. Libraries such as Auth.js add providers (Google, GitHub, credentials) on top of the same cookie-based session idea.

## Interview Questions {#interview-questions}

#### How do you implement authentication in the App Router? Authentication vs authorisation?

**Authentication checks who the user is (login); authorisation checks what that user may do (roles, ownership). In the App Router, a login Server Action or Route Handler verifies the credentials and stores a signed or encrypted session in an `HttpOnly` cookie; every server-side data access then reads that cookie and checks the user's permissions before returning data.**

Explained above: [Authentication in the App Router](#authentication-in-the-app-router)

## References {#references}

- [Authentication](https://nextjs.org/docs/app/guides/authentication) — Next.js documentation (sessions, cookies, Proxy optimistic checks, Data Access Layer), accessed 2026-11-24
- [crypto.createHmac and timingSafeEqual](https://nodejs.org/api/crypto.html) — Node.js documentation, accessed 2026-11-24
- [JSON Web Token (RFC 7519)](https://datatracker.ietf.org/doc/html/rfc7519) — IETF, accessed 2026-11-24
- [Cross-Site Scripting](https://owasp.org/www-community/attacks/xss/) — OWASP, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
