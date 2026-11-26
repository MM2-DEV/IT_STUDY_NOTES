---
description: React notes on Authentication, Authorization and Data Protection: Token Storage and Server-Side Authorisation.
updated: 2026-11-24
layout: concepts
---

### Token Storage and Server-Side Authorisation {#token-storage-and-server-side-authorisation}

**Store session tokens in `HttpOnly`, `Secure`, `SameSite` cookies set by the server, because JavaScript (and therefore an XSS attack) cannot read them; avoid `localStorage` for tokens. Authorisation must be checked on the server for every request, because anything in the browser — hidden buttons, route guards, React state — can be changed or bypassed by the user.**

| Storage | Readable by JavaScript (XSS risk) | Sent automatically (CSRF risk) | Recommendation |
| --- | --- | --- | --- |
| `localStorage` / `sessionStorage` | `localStorage` is readable by any script on the page. | `localStorage` is not sent automatically. | `localStorage` should not hold sensitive tokens. |
| Memory (a JavaScript variable) | A variable is readable by scripts but lost on reload. | A variable is not sent automatically. | Memory is acceptable for short-lived access tokens with a refresh flow. |
| `HttpOnly` cookie | An `HttpOnly` cookie is not readable by JavaScript. | An `HttpOnly` cookie is sent automatically, so add `SameSite` and CSRF protection. | An `HttpOnly`, `Secure`, `SameSite` cookie is the recommended choice. |

**CSRF (cross-site request forgery):** another site makes the logged-in user's browser send a request that carries your cookies. Defend with `SameSite=Lax`/`Strict` cookies, CSRF tokens for cookie-based APIs, checking the `Origin` header, and never changing data with `GET` (details on [Security](/software-engineering/javascript/security)).

**Preventing sensitive data exposure:**

1. Never put secrets (API keys, database passwords) in front-end code or in environment variables that are bundled for the browser (in Next.js, only `NEXT_PUBLIC_*` variables reach the browser).
2. Send only the fields the UI needs; the backend must filter data by the user's permissions.
3. Do not log tokens or personal data to the console or to analytics.

**File-upload security:** check the file type and size on the client for user experience, but **re-check on the server** (by content, not just the extension), limit sizes, store uploads outside the web root or in object storage with random names, scan them if needed, and serve them with safe `Content-Type` and `Content-Disposition` headers.

## Interview Questions {#interview-questions}

#### Where should you store authentication tokens? Why must authorisation be checked on the server?

**Store session tokens in `HttpOnly`, `Secure`, `SameSite` cookies set by the server, because JavaScript (and therefore an XSS attack) cannot read them; avoid `localStorage` for tokens. Authorisation must be checked on the server for every request, because anything in the browser — hidden buttons, route guards, React state — can be changed or bypassed by the user.**

Explained above: [Token Storage and Server-Side Authorisation](#token-storage-and-server-side-authorisation)

## References {#references}

- [Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) and [File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) — OWASP, accessed 2026-11-24
- [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) — MDN Web Docs, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
