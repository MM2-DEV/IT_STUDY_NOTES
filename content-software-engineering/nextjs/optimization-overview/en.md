---
description: Next.js notes on Optimization Overview: Optimizing and Investigating a Slow Route, Core Web Vitals.
updated: 2026-11-24
layout: concepts
---

### Optimizing and Investigating a Slow Route {#optimizing-and-investigating-a-slow-route}

**Measure first, then fix the biggest cost: send less JavaScript (Server Components by default, small Client Components, lazy loading), do less work per request (static rendering and caching, parallel data fetching, streaming slow parts), and load assets efficiently (`next/image`, `next/font`, `next/script`). Track the result with Core Web Vitals.**

**Built-in optimisations:** automatic code splitting per route, prefetching of `<Link>` targets, static rendering and caching, streaming, image and font optimisation, and minified production builds.

**Investigating a slow route:**

1. **Reproduce in production mode** (`next build` + `next start`); development mode is much slower and not representative.
2. **Find the slow layer:** the server (a slow time to first byte → slow queries, sequential `await`s, a route that became dynamic by accident — check the `○`/`ƒ` symbols in the build output) or the browser (large bundles, heavy hydration, large images).
3. **Use the tools:** browser DevTools (Network, Performance, Lighthouse), the React DevTools Profiler, server logs or tracing (`instrumentation.ts`), and the bundle analyser (`next analyze`).
4. **Fix and re-measure:** parallelise or cache data, wrap slow parts in `<Suspense>`, move code to the server, lazy-load heavy widgets.

### Core Web Vitals {#core-web-vitals}

**Core Web Vitals are Google's three user-experience metrics: Largest Contentful Paint (LCP) measures loading — when the largest image or text block appears (good: ≤ 2.5 s); Interaction to Next Paint (INP) measures responsiveness to clicks and typing (good: ≤ 200 ms); and Cumulative Layout Shift (CLS) measures visual stability — how much content jumps (good: ≤ 0.1).**

| Metric | Typical cause of a bad score | Next.js fix |
| --- | --- | --- |
| LCP | A bad LCP comes from a slow server response or a large, late-loading hero image. | Use static rendering or caching, and `next/image` with `loading="eager"` / `fetchPriority="high"` on the hero image. |
| INP | A bad INP comes from long JavaScript tasks on the main thread. | Ship less client JavaScript, split heavy components, and use `useTransition` for slow updates. |
| CLS | A bad CLS comes from images without sizes, late fonts and injected content. | `next/image` reserves space with `width`/`height`, and `next/font` avoids font-swap shifts. |

The `useReportWebVitals` hook from `next/web-vitals` reports these metrics from real users to your analytics.

## Interview Questions {#interview-questions}

#### How do you optimise a Next.js application? How would you investigate a slow route?

**Measure first, then fix the biggest cost: send less JavaScript (Server Components by default, small Client Components, lazy loading), do less work per request (static rendering and caching, parallel data fetching, streaming slow parts), and load assets efficiently (`next/image`, `next/font`, `next/script`). Track the result with Core Web Vitals.**

Explained above: [Optimizing and Investigating a Slow Route](#optimizing-and-investigating-a-slow-route)

#### What are Core Web Vitals?

**Core Web Vitals are Google's three user-experience metrics: Largest Contentful Paint (LCP) measures loading — when the largest image or text block appears (good: ≤ 2.5 s); Interaction to Next Paint (INP) measures responsiveness to clicks and typing (good: ≤ 200 ms); and Cumulative Layout Shift (CLS) measures visual stability — how much content jumps (good: ≤ 0.1).**

Explained above: [Core Web Vitals](#core-web-vitals)

## References {#references}

- [Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading) — Next.js documentation (`next/dynamic`, `ssr: false`), accessed 2026-11-24
- [Image Optimization](https://nextjs.org/docs/app/getting-started/images) and [Image component](https://nextjs.org/docs/app/api-reference/components/image) — Next.js documentation (`preload`, deprecated `priority`, formats), accessed 2026-11-24
- [Font Optimization](https://nextjs.org/docs/app/getting-started/fonts) — Next.js documentation, accessed 2026-11-24
- [Script component](https://nextjs.org/docs/app/api-reference/components/script) — Next.js documentation (loading strategies), accessed 2026-11-24
- [Package Bundling](https://nextjs.org/docs/app/guides/package-bundling) — Next.js documentation (`next analyze`, `optimizePackageImports`), accessed 2026-11-24
- [Link](https://nextjs.org/docs/app/api-reference/components/link) — Next.js documentation (prefetching), accessed 2026-11-24
- [Web Vitals](https://web.dev/articles/vitals) — web.dev, Google, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
