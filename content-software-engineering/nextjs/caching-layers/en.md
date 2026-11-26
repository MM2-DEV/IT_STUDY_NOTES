---
description: Next.js notes on Caching Layers: Request Memoization vs the Data Cache.
updated: 2026-11-24
layout: concepts
---

### Request Memoization vs the Data Cache {#request-memoization-vs-the-data-cache}

**Next.js has a per-request layer and persistent layers: request memoization removes duplicate `fetch` calls within one server render; the Data Cache keeps `fetch` responses (opted in with `cache: "force-cache"` or `next.revalidate`) across requests and deployments; the full-route (static HTML) cache stores prerendered pages; and the client cache keeps visited and prefetched route segments in the browser's memory for instant navigation.**

| Layer | What it stores | How long |
| --- | --- | --- |
| Request memoization | Request memoization stores the result of a `GET` `fetch` with the same URL and options during one render. | It lasts for one server render pass only. |
| Data Cache | The Data Cache stores `fetch` responses that opted in to caching. | It lasts until time-based or on-demand revalidation. |
| Prerendered routes | The route cache stores the HTML and RSC payload of static routes. | It lasts until the route is revalidated or the app is redeployed. |
| Client cache | The client cache stores the RSC payload of visited and prefetched layouts and loading states in browser memory; pages are reused for back and forward navigation. | It lasts for the session; a page refresh clears it. |

Memoization — the page and its `<Header>` both call `getProfile()` (Next.js 16.4.3, without Cache Components):

```tsx
async function getProfile() {
  const res = await fetch("http://localhost:3412/profile");   // same URL and options
  return res.json();
}
```

```text tab="Test API request count"
one request to /data/memo → /profile called 1 time (two calls in the code)
```

1. **`fetch` cache options:** `cache: "no-store"` fetches fresh data on every request (the default behaviour now); `cache: "force-cache"` stores the response in the Data Cache; `next: { revalidate: 60 }` caches it and refreshes it at most every 60 seconds; `next: { tags: ["products"] }` labels it for on-demand revalidation.
2. **Non-`fetch` data** (an ORM or database): use React `cache()` to memoise within a render, and `unstable_cache` (previous model) or `"use cache"` (Cache Components) for persistent caching.
3. **Version note:** with **Cache Components** (`cacheComponents: true`, the default for new Next.js 16 projects), you cache with the `"use cache"` directive plus `cacheLife("hours")` and `cacheTag("products")`, at the function or component level; `use cache` entries are in memory per deployment unless a remote cache handler is configured.

## Interview Questions {#interview-questions}

#### What caching does Next.js do? What is request memoization vs the Data Cache?

**Next.js has a per-request layer and persistent layers: request memoization removes duplicate `fetch` calls within one server render; the Data Cache keeps `fetch` responses (opted in with `cache: "force-cache"` or `next.revalidate`) across requests and deployments; the full-route (static HTML) cache stores prerendered pages; and the client cache keeps visited and prefetched route segments in the browser's memory for instant navigation.**

Explained above: [Request Memoization vs the Data Cache](#request-memoization-vs-the-data-cache)

## References {#references}

- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data) — Next.js documentation (server and client fetching, sequential and parallel fetching), accessed 2026-11-24
- [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) — Next.js documentation (cache options, memoization), accessed 2026-11-24
- [Caching](https://nextjs.org/docs/app/getting-started/caching) and [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation, accessed 2026-11-24
- [Client Cache](https://nextjs.org/docs/app/glossary#client-cache) — Next.js documentation glossary, accessed 2026-11-24
- [cache](https://react.dev/reference/react/cache) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
