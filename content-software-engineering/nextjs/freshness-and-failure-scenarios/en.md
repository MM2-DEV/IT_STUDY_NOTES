---
description: Next.js notes on Freshness and Failure Scenarios: Handling Stale Data and API Failures.
updated: 2026-11-24
layout: concepts
---

### Handling Stale Data and API Failures {#handling-stale-data-and-api-failures}

**Find which cache keeps the old data and invalidate it at the moment the data changes — usually with a tag on the fetch and `revalidateTag` / `updateTag` in the action that saves it — and design pages so that a failing API breaks only its own section, using error boundaries, Suspense and fallbacks.**

1. **"An admin updated a product but the list still shows the old price":** the list is static or cached. Tag the product fetches (`next: { tags: ["products"] }` or `cacheTag`) and call `updateTag("products")` in the save action (or `revalidateTag` from a webhook Route Handler); alternatively `revalidatePath("/products")`. A short `revalidate` time is a fallback, not a fix.
2. **"A dashboard shows outdated information":** user-specific data should not be cached across users — make the route dynamic (it reads the session cookie) and fetch with `cache: "no-store"`; after a mutation, revalidate or call `router.refresh()` to refetch on the client.
3. **Caching frequently accessed data:** cache stable, shared data (categories, settings) with `force-cache` / `"use cache"` and a sensible lifetime; never cache per-user data in a shared cache.
4. **An API fails during Server Component rendering:** an uncaught error shows the nearest `error.tsx`. For a **degradable** part (recommendations), catch the error in that component and render a fallback, or use `Promise.allSettled`; for a **fatal** part (the product itself), let `error.tsx` show a retry, or call `notFound()` for a missing item.

## Interview Questions {#interview-questions}

#### How would you handle stale data and API failures?

**Find which cache keeps the old data and invalidate it at the moment the data changes — usually with a tag on the fetch and `revalidateTag` / `updateTag` in the action that saves it — and design pages so that a failing API breaks only its own section, using error boundaries, Suspense and fallbacks.**

Explained above: [Handling Stale Data and API Failures](#handling-stale-data-and-api-failures)

## References {#references}

- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data) — Next.js documentation (server and client fetching, sequential and parallel fetching), accessed 2026-11-24
- [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) — Next.js documentation (cache options, memoization), accessed 2026-11-24
- [Caching](https://nextjs.org/docs/app/getting-started/caching) and [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation, accessed 2026-11-24
- [revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath), [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag) and [updateTag](https://nextjs.org/docs/app/api-reference/functions/updateTag) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
