---
description: Next.js notes on Sessions, Refresh and Logout: Token Refresh Flow.
updated: 2026-11-24
layout: concepts
---

### Token Refresh Flow {#token-refresh-flow}

**The server (or the API client) notices the expired access token — a 401 or a past `exp` — sends the refresh token to the auth server's refresh endpoint, receives a new access token (and usually a new, rotated refresh token), stores them in HttpOnly cookies, and retries the original request; if the refresh token is also expired or revoked, the user is logged out and sent to the login page.**

1. **Where to refresh:** in a Route Handler or Server Action (or in Proxy for page requests), so the refresh token never reaches browser JavaScript.
2. **Rotation:** issue a new refresh token on every refresh and invalidate the old one; reuse of an old token signals theft.
3. **Session expiry:** give the cookie and the token the same lifetime, and on expiry redirect to `/login?next=/current-page`; a "sliding" session extends the expiry on activity.
4. **Logout:** delete the session cookie on the server (`(await cookies()).delete("session")`) and revoke the refresh token or database session, so a copied token stops working.
5. **Server and Client Components:** read the session in Server Components and pass only what the UI needs (name, role) to Client Components as props or context — never the token.

## Interview Questions {#interview-questions}

#### An access token has expired but the refresh token is valid. What is the flow?

**The server (or the API client) notices the expired access token — a 401 or a past `exp` — sends the refresh token to the auth server's refresh endpoint, receives a new access token (and usually a new, rotated refresh token), stores them in HttpOnly cookies, and retries the original request; if the refresh token is also expired or revoked, the user is logged out and sent to the login page.**

Explained above: [Token Refresh Flow](#token-refresh-flow)

## References {#references}

- [Authentication](https://nextjs.org/docs/app/guides/authentication) — Next.js documentation (sessions, cookies, Proxy optimistic checks, Data Access Layer), accessed 2026-11-24
- [proxy.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
