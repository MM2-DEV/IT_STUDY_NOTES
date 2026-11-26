---
description: Next.js notes on Secrets and Environment Variables: Public and Private Environment Variables.
updated: 2026-11-24
layout: concepts
---

### Public and Private Environment Variables {#public-and-private-environment-variables}

**Variables in `.env` files are available only on the server unless their name starts with `NEXT_PUBLIC_`; a `NEXT_PUBLIC_` value is inlined into the browser JavaScript at build time, so it is public. A secret API key must be a private variable used only in server code — Server Components, Route Handlers and Server Actions — and the browser calls your server instead of the third-party API.**

```text tab=".env.local"
SESSION_SECRET=dev-only-placeholder-secret-change-me
PAYMENT_API_KEY=placeholder-private-key
NEXT_PUBLIC_SITE_NAME=Study Shop
```

```tsx tab="Client.tsx (mistake)"
"use client";
export function Client() {
  return (
    <p>
      client: site={process.env.NEXT_PUBLIC_SITE_NAME} key=
      {String(process.env.PAYMENT_API_KEY)}
    </p>
  );
}
```

```text tab="Server HTML (curl)"
<p>server: key available=true</p>
<p>client: site=Study Shop key=placeholder-private-key</p>
browser JavaScript files containing the private key: 0
```

```text tab="Browser (headless Chrome)"
Uncaught Error: Minified React error #418; visit https://react.dev/errors/418?args[]=text&args[]= for the full message ...
DOM after hydration: server: key available=true | client: site=Study Shop key=undefined
```

1. React error #418 is a hydration mismatch. The private key was **not** in the JavaScript bundle, but because the Client Component was also rendered on the server, its value was **written into the HTML** — a leak. Read secrets only in server-only modules (the `server-only` marker package makes an accidental client import a build error).
2. `NEXT_PUBLIC_` values are **frozen at build time**; changing them needs a rebuild.
3. Keep `.env*.local` out of Git, and set production secrets in the hosting platform's settings.

## Interview Questions {#interview-questions}

#### How do NEXT_PUBLIC_ and private environment variables differ? Where should an API key live?

**Variables in `.env` files are available only on the server unless their name starts with `NEXT_PUBLIC_`; a `NEXT_PUBLIC_` value is inlined into the browser JavaScript at build time, so it is public. A secret API key must be a private variable used only in server code — Server Components, Route Handlers and Server Actions — and the browser calls your server instead of the third-party API.**

Explained above: [Public and Private Environment Variables](#public-and-private-environment-variables)

## References {#references}

- [Data Security](https://nextjs.org/docs/app/guides/data-security) — Next.js documentation (Server Action origin check, CSRF), accessed 2026-11-24
- [Environment Variables](https://nextjs.org/docs/app/guides/environment-variables) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
