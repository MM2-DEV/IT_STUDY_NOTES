---
description: Next.js notes on Static and Dynamic Rendering: How Next.js Chooses Static or Dynamic Rendering.
updated: 2026-11-24
layout: concepts
---

### How Does Next.js Choose Static or Dynamic Rendering? {#how-next-js-chooses-static-or-dynamic-rendering}

**A route is rendered statically at build time unless it uses something that is only known at request time — a Request-time API (`cookies()`, `headers()`, `searchParams`, `draftMode()`), `connection()`, or an uncached `fetch` — in which case Next.js renders it dynamically on every request. The build output shows the result: `○` static, `●` SSG with `generateStaticParams`, `ƒ` dynamic.**

1. **Static rendering** gives the fastest response (served from a cache or CDN) and is the default.
2. **Dynamic rendering** is needed for personalised or request-specific data; it costs server work per request.
3. **Request data is the switch:** in the build output in [SSR, SSG, ISR and CSR](/software-engineering/nextjs/ssr-ssg-isr-and-csr), `/render/ssr` (reads `cookies()`) and `/render/search` (reads `searchParams`) are `ƒ`, while the same timestamp code without them is `○`.
4. **Keep request data low in the tree:** reading cookies in the root layout makes every page dynamic.
5. **Version note:** with **Cache Components** enabled (`cacheComponents: true`, the default for new Next.js 16 projects), the `dynamic` and `revalidate` segment exports are removed; you mark cached parts with `"use cache"` and `cacheLife`, and wrap request-time parts in `<Suspense>` (see Partial Prerendering in [Rendering Strategy by Scenario](/software-engineering/nextjs/rendering-scenarios)).

## Interview Questions {#interview-questions}

#### How does Next.js decide whether a route is static or dynamic?

**A route is rendered statically at build time unless it uses something that is only known at request time — a Request-time API (`cookies()`, `headers()`, `searchParams`, `draftMode()`), `connection()`, or an uncached `fetch` — in which case Next.js renders it dynamically on every request. The build output shows the result: `○` static, `●` SSG with `generateStaticParams`, `ƒ` dynamic.**

Explained above: [How Does Next.js Choose Static or Dynamic Rendering?](#how-next-js-chooses-static-or-dynamic-rendering)

## References {#references}

- [Caching](https://nextjs.org/docs/app/getting-started/caching) — Next.js documentation (Cache Components, Partial Prerendering), accessed 2026-11-24
- [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation (`revalidate`, static and dynamic rendering), accessed 2026-11-24
- [Incremental Static Regeneration](https://nextjs.org/docs/app/guides/incremental-static-regeneration) and [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
