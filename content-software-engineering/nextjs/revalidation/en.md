---
description: Next.js notes on Revalidation: Time-Based and On-Demand Revalidation.
updated: 2026-11-24
layout: concepts
---

### Time-Based and On-Demand Revalidation {#time-based-and-on-demand-revalidation}

**Revalidation is how cached data or pages are refreshed: time-based revalidation (`revalidate` seconds, or `cacheLife`) refreshes them automatically after a period, and on-demand revalidation refreshes them right after a change by calling `revalidatePath` (for a route) or `revalidateTag` / `updateTag` (for every piece of data with a tag) from a Server Action or Route Handler.**

The example uses Next.js 16.4.3 without Cache Components.

```tsx tab="Page"
// app/data/product/page.tsx — static; the response is cached and tagged
export default async function Page() {
  const res = await fetch("http://localhost:3412/product", {
    cache: "force-cache",
    next: { tags: ["products"] },
  });
  const product = await res.json();
  return <p>{product.name}: ৳{product.price}</p>;
}
```

```ts tab="Route Handler"
// app/api/revalidate/route.ts — called after the admin saves a product
import { revalidateTag } from "next/cache";

export async function POST() {
  revalidateTag("products", "max");   // mark tagged data stale
  return Response.json({ revalidated: "products" });
}
```

```text tab="Result"
1. request                          → Fountain Pen: ৳450   (backend hits: 1, from the build)
2. price changed to 500 in backend  → Fountain Pen: ৳450   (cached; backend not called)
3. POST /api/revalidate             → {"revalidated":"products"}
4. request                          → Fountain Pen: ৳450   (stale copy served; refetch starts: hits 2)
5. request                          → Fountain Pen: ৳500   (fresh)
```

| Function | Invalidates | Typical use |
| --- | --- | --- |
| `revalidatePath("/products")` | `revalidatePath` refreshes one route path (page or layout). | Use it when one known page shows the changed data. |
| `revalidateTag("products", "max")` | `revalidateTag` marks all data with that tag stale, on every page that uses it, and serves stale data while refetching. | Use it when the data appears on many pages; it works in Server Actions and Route Handlers. |
| `updateTag("products")` | `updateTag` expires the tag immediately, so the next request waits for fresh data. | Use it in a Server Action when the user must see their own change at once (read-your-own-writes). |

**Version note (Next.js 16):** `revalidateTag` takes a second argument — a `cacheLife` profile such as `"max"` (recommended) or `{ expire: 0 }`; the one-argument form is deprecated. `updateTag` is new and works only in Server Actions.

## Interview Questions {#interview-questions}

#### What is revalidation? Time-based vs on-demand; revalidatePath vs revalidateTag?

**Revalidation is how cached data or pages are refreshed: time-based revalidation (`revalidate` seconds, or `cacheLife`) refreshes them automatically after a period, and on-demand revalidation refreshes them right after a change by calling `revalidatePath` (for a route) or `revalidateTag` / `updateTag` (for every piece of data with a tag) from a Server Action or Route Handler.**

Explained above: [Time-Based and On-Demand Revalidation](#time-based-and-on-demand-revalidation)

## References {#references}

- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data) — Next.js documentation (server and client fetching, sequential and parallel fetching), accessed 2026-11-24
- [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) — Next.js documentation (cache options, memoization), accessed 2026-11-24
- [Caching](https://nextjs.org/docs/app/getting-started/caching) and [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation, accessed 2026-11-24
- [revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath), [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag) and [updateTag](https://nextjs.org/docs/app/api-reference/functions/updateTag) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
