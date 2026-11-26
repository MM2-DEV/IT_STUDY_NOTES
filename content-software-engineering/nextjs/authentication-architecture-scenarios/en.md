---
description: Next.js notes on Authentication Architecture Scenarios: Next.js Frontend with a Django Backend.
updated: 2026-11-24
layout: concepts
---

### Next.js Frontend with a Django Backend {#next-js-frontend-with-a-django-backend}

**Let Django own users and tokens, and let Next.js act as the secure middle layer (a "backend for frontend"): the login Server Action posts the credentials to Django, stores the returned access and refresh tokens in HttpOnly cookies, and Server Components, Server Actions and Route Handlers attach the access token when they call Django — so the browser never handles the tokens.**

1. **Login:** form → Server Action → Django's token endpoint (for example, Django REST Framework with JWT) → `cookies().set(...)` with `httpOnly`, `secure`, `sameSite`.
2. **Data:** Server Components fetch from Django with `Authorization: Bearer <access token>` read from the cookie; Django checks permissions again.
3. **Refresh:** on a 401 from Django, call its refresh endpoint and update the cookies ([Token Refresh Flow](/software-engineering/nextjs/sessions-refresh-and-logout)).
4. **No tokens in Redux or `localStorage`:** keep only non-secret user info (name, role) in client state; the tokens stay in HttpOnly cookies handled by the server.
5. **Same site:** host both under the same parent domain (`app.example.com`, `api.example.com`) or proxy Django through Next.js so cookies and CORS stay simple.

## Interview Questions {#interview-questions}

#### How would you build authentication with a Next.js frontend and a Django backend?

**Let Django own users and tokens, and let Next.js act as the secure middle layer (a "backend for frontend"): the login Server Action posts the credentials to Django, stores the returned access and refresh tokens in HttpOnly cookies, and Server Components, Server Actions and Route Handlers attach the access token when they call Django — so the browser never handles the tokens.**

Explained above: [Next.js Frontend with a Django Backend](#next-js-frontend-with-a-django-backend)

## References {#references}

- [Authentication](https://nextjs.org/docs/app/guides/authentication) — Next.js documentation (sessions, cookies, Proxy optimistic checks, Data Access Layer), accessed 2026-11-24
- [JSON Web Token (RFC 7519)](https://datatracker.ietf.org/doc/html/rfc7519) — IETF, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
