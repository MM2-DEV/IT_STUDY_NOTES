---
description: Next.js notes on Static Export and Legacy Features: Static Export and Removed Features.
updated: 2026-11-24
layout: concepts
---

### Static Export and Removed Features {#static-export-and-removed-features}

**`output: "export"` in `next.config` builds the app into plain HTML, CSS and JavaScript files in the `out/` folder, which any static host or CDN can serve without a Node.js server; features that need a server at request time — Proxy, cookies, rewrites, redirects, headers, ISR, Draft Mode, Server Actions, intercepting routes, image optimisation with the default loader, dynamic routes without `generateStaticParams`, and Route Handlers that read the request — are not available.**

```ts tab="next.config.ts"
import type { NextConfig } from "next";
const nextConfig: NextConfig = { output: "export" };   // build plain HTML/CSS/JS into out/
export default nextConfig;
```

```text tab="out/ after next build"
./404.html
./about.html
./index.html
./_not-found.html
```

```text tab="A Route Handler that reads cookies"
Error: export const dynamic = "force-static"/export const revalidate not configured on route "/api/time" with "output: export". See more info here: https://nextjs.org/docs/advanced-features/static-html-export
```

**Removed or legacy features:**

1. **`next export`** (the command) was removed in v14; use `output: "export"`.
2. **AMP** support was removed in v16.
3. **`middleware.ts`** is deprecated and renamed `proxy.ts` in v16.
4. **`next lint`** was removed in v16, and `next build` no longer runs linting; run ESLint (or Biome) directly.

## Interview Questions {#interview-questions}

#### What is a static export? Which old features were removed?

**`output: "export"` in `next.config` builds the app into plain HTML, CSS and JavaScript files in the `out/` folder, which any static host or CDN can serve without a Node.js server; features that need a server at request time — Proxy, cookies, rewrites, redirects, headers, ISR, Draft Mode, Server Actions, intercepting routes, image optimisation with the default loader, dynamic routes without `generateStaticParams`, and Route Handlers that read the request — are not available.**

Explained above: [Static Export and Removed Features](#static-export-and-removed-features)

## References {#references}

- [next.config.js](https://nextjs.org/docs/app/api-reference/config/next-config-js), [redirects](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) and [headers](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers) — Next.js documentation, accessed 2026-11-24
- [Upgrading to Version 16](https://nextjs.org/docs/app/guides/upgrading/version-16) — Next.js documentation, accessed 2026-11-24
- [Static Exports](https://nextjs.org/docs/app/guides/static-exports) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
