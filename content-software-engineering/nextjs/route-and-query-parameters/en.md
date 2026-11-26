---
description: Next.js notes on Route and Query Parameters: Reading Route and Search Parameters.
updated: 2026-11-24
layout: concepts
---

### Reading Route and Search Parameters {#reading-route-and-search-parameters}

**In a Server Component page, `params` (from dynamic segments such as `[id]`) and `searchParams` (the query string) are props that are promises since Next.js 15 and must be awaited; in a Client Component, `useParams()` returns the route parameters and `useSearchParams()` returns a read-only `URLSearchParams`. Store filters, sorting and pagination in the search parameters so the page can be shared, bookmarked and rendered on the server.**

```tsx tab="Filters.tsx"
"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());  // keep the other filters
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`);          // no new history entry per click
  }

  return (
    <div>
      <button id="pens" onClick={() => setParam("category", "pens")}>
        Pens
      </button>
      <button id="cheap" onClick={() => setParam("sort", "price")}>
        Sort by price
      </button>
    </div>
  );
}
```

```tsx tab="page.tsx"
import { Suspense } from "react";
import { Filters } from "./Filters";

export default async function Page({ searchParams }: PageProps<"/catalog">) {
  const { category = "all", sort = "name" } = await searchParams;   // the server reads the same URL
  return (
    <main>
      <Suspense><Filters /></Suspense>
      <p id="result">Showing {String(category)} sorted by {String(sort)}</p>
    </main>
  );
}
```

```text tab="In the browser"
loaded         | URL: /catalog | Showing all sorted by name
click Pens     | URL: /catalog?category=pens | Showing pens sorted by name
click Sort     | URL: /catalog?category=pens&sort=price | Showing pens sorted by price
```

| Hook | Returns | Example for `/shop/pens?sort=price` (route `/shop/[category]`) |
| --- | --- | --- |
| `useParams()` | `useParams` returns the dynamic route segments as an object. | `{ category: "pens" }` |
| `useSearchParams()` | `useSearchParams` returns the query string as a read-only `URLSearchParams`. | `searchParams.get("sort")` → `"price"` |
| `usePathname()` | `usePathname` returns the current path without the query string. | `"/shop/pens"` |

1. **Wrap a component that uses `useSearchParams` in `<Suspense>`:** on a prerendered route, everything up to the nearest Suspense boundary is otherwise rendered only on the client.
2. **Nested navigation:** a `layout.tsx` with a menu of `<Link>`s wraps the child pages; use `usePathname()` to highlight the active link.

## Interview Questions {#interview-questions}

#### How do you read route and search parameters? How do you keep filters in the URL?

**In a Server Component page, `params` (from dynamic segments such as `[id]`) and `searchParams` (the query string) are props that are promises since Next.js 15 and must be awaited; in a Client Component, `useParams()` returns the route parameters and `useSearchParams()` returns a read-only `URLSearchParams`. Store filters, sorting and pagination in the search parameters so the page can be shared, bookmarked and rendered on the server.**

Explained above: [Reading Route and Search Parameters](#reading-route-and-search-parameters)

## References {#references}

- [Link](https://nextjs.org/docs/app/api-reference/components/link) — Next.js documentation, accessed 2026-11-24
- [useParams](https://nextjs.org/docs/app/api-reference/functions/use-params), [useSearchParams](https://nextjs.org/docs/app/api-reference/functions/use-search-params) and [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
