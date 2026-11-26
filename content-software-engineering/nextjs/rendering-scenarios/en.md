---
description: Next.js notes on Rendering Scenarios: Rendering Strategy by Scenario.
updated: 2026-11-24
layout: concepts
---

### Rendering Strategy by Scenario {#rendering-strategy-by-scenario}

**Choose per part of the page, not per app: make everything static that can be static, add time-based or on-demand revalidation for content that changes, render per request only what depends on the user or the request, and stream slow parts behind Suspense.**

1. **E-commerce product page:** ISR or cached data for the product details and price (revalidate on a timer, or on demand with `revalidatePath` / `revalidateTag` when an admin edits the product); stock and the cart as small dynamic or client parts.
2. **Personalised dashboard:** dynamic rendering (it reads the session cookie); fetch the widgets in parallel and stream each slow widget behind `<Suspense>`.
3. **Thousands of blog posts:** `generateStaticParams` for the most popular posts only; the rest render on the first request and are then cached, which keeps build times short. Add revalidation if posts are edited.
4. **A slow third-party API:** never block the page — wrap that part in `<Suspense>`, cache the response if it can be slightly stale, and show an error boundary if it fails.
5. **Mixed static and dynamic content on one page:** **Partial Prerendering (PPR)**, enabled with Cache Components in Next.js 16 — the static shell (header, product text) is prerendered and served instantly, and the dynamic holes (cart count, recommendations) wrapped in `<Suspense>` stream in at request time.
6. **Admin panel or editor behind a login with no SEO needs:** client rendering of the interactive parts is acceptable; still protect the data on the server.

## Interview Questions {#interview-questions}

#### Which rendering strategy would you choose in these scenarios?

**Choose per part of the page, not per app: make everything static that can be static, add time-based or on-demand revalidation for content that changes, render per request only what depends on the user or the request, and stream slow parts behind Suspense.**

Explained above: [Rendering Strategy by Scenario](#rendering-strategy-by-scenario)

## References {#references}

- [Caching](https://nextjs.org/docs/app/getting-started/caching) — Next.js documentation (Cache Components, Partial Prerendering), accessed 2026-11-24
- [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation (`revalidate`, static and dynamic rendering), accessed 2026-11-24
- [Incremental Static Regeneration](https://nextjs.org/docs/app/guides/incremental-static-regeneration) and [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — Next.js documentation, accessed 2026-11-24
- [Streaming](https://nextjs.org/docs/app/guides/streaming) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
