---
description: Next.js notes on Server-Side Authorization: Server-Side Authorization and Server Action Risks.
updated: 2026-11-24
layout: concepts
---

### Server-Side Authorization and Server Action Risks {#server-side-authorization-and-server-action-risks}

**Everything in the browser can be read and changed by the user — hidden buttons, client-side role checks, request bodies and cookies (except their signature) — so only checks that run on the server, next to the data, are real security. Server Actions are public POST endpoints: anyone can call them with any arguments, so each one must authenticate, authorise and validate on its own.**

1. **Check in every Server Action and Route Handler,** not only in the page that shows the form: `const session = await verifySession(); if (session.role !== "admin") throw new Error("Forbidden");`.
2. **Never trust IDs from the client:** take the user ID from the session, and check ownership of the resource (the 403 in step 6 of [Protecting a Route](/software-engineering/nextjs/protecting-routes-and-data)).
3. **Return only needed fields** (a DTO), so secrets and other users' data never reach the client.
4. **Do not export internal helpers from `"use server"` files** — each export becomes callable.
5. Rate-limit login and expensive actions, and log authorisation failures.

## Interview Questions {#interview-questions}

#### Why must authorisation happen on the server? What are the risks with Server Actions?

**Everything in the browser can be read and changed by the user — hidden buttons, client-side role checks, request bodies and cookies (except their signature) — so only checks that run on the server, next to the data, are real security. Server Actions are public POST endpoints: anyone can call them with any arguments, so each one must authenticate, authorise and validate on its own.**

Explained above: [Server-Side Authorization and Server Action Risks](#server-side-authorization-and-server-action-risks)

## References {#references}

- [Authentication](https://nextjs.org/docs/app/guides/authentication) — Next.js documentation (sessions, cookies, Proxy optimistic checks, Data Access Layer), accessed 2026-11-24
- [Data Security](https://nextjs.org/docs/app/guides/data-security) — Next.js documentation (Server Action origin check, CSRF), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
