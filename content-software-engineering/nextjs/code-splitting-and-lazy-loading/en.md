---
description: Next.js notes on Code Splitting and Lazy Loading: Code Splitting, next/dynamic and Lazy Loading.
updated: 2026-11-24
layout: concepts
---

### Code Splitting, next/dynamic and Lazy Loading {#code-splitting-next-dynamic-and-lazy-loading}

**Code splitting divides the JavaScript into smaller chunks so that each page loads only what it needs; Next.js splits automatically by route. Lazy loading goes further inside a page: `next/dynamic` (built on `React.lazy` and `Suspense`) puts a Client Component in its own chunk that is downloaded only when the component is rendered, with an optional loading placeholder; `ssr: false` also skips its server pre-rendering.**

```tsx
"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("./HeavyChart"), {
  loading: () => <p>Loading chart...</p>,      // shown while the chunk downloads
  ssr: false,                                    // browser-only component (allowed in Client Components)
});

export default function Page() {
  const [show, setShow] = useState(false);
  return (
    <main>
      <button id="show" onClick={() => setShow(true)}>Show chart</button>
      {show && <HeavyChart />}
    </main>
  );
}
```

```text tab="In the browser"
JS files loaded on page load: 8 | chart code among them: false
after clicking Show chart: new JS files: 1 | chart code among them: true | HEAVY_CHART_MARKER: chart rendered
server HTML contains the chart: 0
```

```text tab="ssr: false in a Server Component (next build)"
Error: `ssr: false` is not allowed with `next/dynamic` in Server Components. Please move it into a Client Component.
```

1. **Lazy-load** what is not needed for the first view: modals, charts, editors, maps, below-the-fold widgets.
2. **`ssr: false`** is for components that use `window` or other browser-only APIs on import; it must be used inside a Client Component.
3. **Server Components** are not sent to the browser at all, so they need no lazy loading; lazy loading applies to Client Components.
4. **Prefetching:** `<Link>` downloads the linked route in the background when it enters the viewport (production only); static routes are prefetched fully, dynamic routes down to the nearest `loading.tsx`. Use `prefetch={false}` for very long lists of links.

## Interview Questions {#interview-questions}

#### What is code splitting? How do next/dynamic and lazy loading work?

**Code splitting divides the JavaScript into smaller chunks so that each page loads only what it needs; Next.js splits automatically by route. Lazy loading goes further inside a page: `next/dynamic` (built on `React.lazy` and `Suspense`) puts a Client Component in its own chunk that is downloaded only when the component is rendered, with an optional loading placeholder; `ssr: false` also skips its server pre-rendering.**

Explained above: [Code Splitting, next/dynamic and Lazy Loading](#code-splitting-next-dynamic-and-lazy-loading)

## References {#references}

- [Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading) — Next.js documentation (`next/dynamic`, `ssr: false`), accessed 2026-11-24
- [Link](https://nextjs.org/docs/app/api-reference/components/link) — Next.js documentation (prefetching), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
