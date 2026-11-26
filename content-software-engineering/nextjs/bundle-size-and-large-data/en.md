---
description: Next.js notes on Bundle Size and Large Data: Reducing Bundle Size and Rendering Large Lists.
updated: 2026-11-24
layout: concepts
---

### Reducing Bundle Size and Rendering Large Lists {#reducing-bundle-size-and-rendering-large-lists}

**Analyse the bundle with `next analyze` (the Turbopack bundle analyser, Next.js 16.1+) to find large modules and why they are included; reduce it by keeping code in Server Components, making Client Components small leaves, lazy-loading heavy widgets, importing only what you use, and replacing large dependencies with smaller ones or built-in APIs. For large data, never send or render everything at once: paginate or filter on the server and virtualise long lists.**

**Reducing the client bundle:**

1. Move `"use client"` down to the interactive leaves ([Component Boundary Scenarios](/software-engineering/nextjs/component-boundary-scenarios)).
2. Lazy-load heavy components with `next/dynamic`.
3. Use named imports; `optimizePackageImports` in `next.config` loads only the used modules of large icon or utility libraries.
4. Prefer built-in APIs (`Intl` for formatting, `fetch`, `URLSearchParams`) over extra libraries.

**Large tables and lists:**

1. **Server-side pagination or filtering:** keep `page`, `sort` and `filter` in the URL search parameters and let the Server Component fetch only one page (see [Route and Query Parameters](/software-engineering/nextjs/route-and-query-parameters)).
2. **Virtualisation (windowing):** render only the rows visible in the scroll area plus a small buffer, so 10,000 rows cost about as much as 30.
3. **Infinite scroll or "Load more"** with `IntersectionObserver`, fetching the next page on demand.
4. **Stable `key`s, memoised rows** (`React.memo`) and **`useDeferredValue`** for filtering as the user types.

## Interview Questions {#interview-questions}

#### How do you analyse and reduce bundle size? How do you render large tables and lists?

**Analyse the bundle with `next analyze` (the Turbopack bundle analyser, Next.js 16.1+) to find large modules and why they are included; reduce it by keeping code in Server Components, making Client Components small leaves, lazy-loading heavy widgets, importing only what you use, and replacing large dependencies with smaller ones or built-in APIs. For large data, never send or render everything at once: paginate or filter on the server and virtualise long lists.**

Explained above: [Reducing Bundle Size and Rendering Large Lists](#reducing-bundle-size-and-rendering-large-lists)

## References {#references}

- [Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading) — Next.js documentation (`next/dynamic`, `ssr: false`), accessed 2026-11-24
- [Package Bundling](https://nextjs.org/docs/app/guides/package-bundling) — Next.js documentation (`next analyze`, `optimizePackageImports`), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
