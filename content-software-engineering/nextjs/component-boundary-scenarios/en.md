---
description: Next.js notes on Component Boundary Scenarios: Server/Client Boundary Scenarios.
updated: 2026-11-24
layout: concepts
---

### Server/Client Boundary Scenarios {#server-client-boundary-scenarios}

**Keep data loading and layout in Server Components, and turn only the interactive leaves into Client Components, passing them serialisable data; this keeps the browser bundle small and secrets on the server.**

1. **A dashboard with interactive charts and tables:** the page and layout are Server Components that fetch the data (in parallel) and pass plain arrays to small Client Components — `<SalesChart data={…} />`, `<FilterBar />` — that handle interaction; wrap slow parts in `<Suspense>`.
2. **Fetching from a protected API:** do it in a Server Component, Route Handler or Server Action, where the API key or the user's session is available and never reaches the browser.
3. **`"use client"` in the root layout:** the whole app becomes client code — every component is bundled for the browser, Server Components and server-side data fetching are lost, the bundle grows and secrets could leak. Move `"use client"` down to the interactive parts; for providers (theme, auth), create a small `Providers` Client Component that wraps `{children}`.
4. **Minimising client JavaScript:** keep Client Components small and at the leaves, pass Server Components as `children` instead of importing them, lazy-load heavy client widgets with `next/dynamic`, and avoid large libraries in client code.
5. **A library that needs browser APIs** (a chart or map): import it only inside a Client Component; if it touches `window` on import, load it with `next/dynamic(() => import(…), { ssr: false })` inside a Client Component.
6. **A cart button on a server-rendered product page:** keep the page as a Server Component and render a small `<AddToCart productId={id} />` Client Component — exactly the example in [Server vs Client Components](/software-engineering/nextjs/server-components-and-client-components).

## Interview Questions {#interview-questions}

#### How would you answer the common Server/Client boundary scenarios?

**Keep data loading and layout in Server Components, and turn only the interactive leaves into Client Components, passing them serialisable data; this keeps the browser bundle small and secrets on the server.**

Explained above: [Server/Client Boundary Scenarios](#server-client-boundary-scenarios)

## References {#references}

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Next.js documentation, accessed 2026-11-24
- ['use client'](https://react.dev/reference/rsc/use-client) — React documentation (serialisable props), accessed 2026-11-24
- [Server Components](https://react.dev/reference/rsc/server-components) — React documentation, accessed 2026-11-24
- [Lazy Loading (next/dynamic)](https://nextjs.org/docs/app/guides/lazy-loading) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
