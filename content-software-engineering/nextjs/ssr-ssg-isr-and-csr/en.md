---
description: Next.js notes on SSR, SSG, ISR and CSR.
updated: 2026-11-24
layout: concepts
---

### SSR, SSG, ISR and CSR {#ssr-ssg-isr-and-csr-2}

**They differ in when and where the HTML is produced: SSG builds it once at build time, ISR builds it statically and regenerates it in the background after a time limit, SSR renders it on the server for every request, and CSR sends a near-empty page that JavaScript fills in the browser.**

| Strategy | When the HTML is made | Use it for |
| --- | --- | --- |
| SSG (static) | SSG renders the page once at build time and serves it from a CDN. | Use SSG for content that rarely changes: marketing pages, documentation, blog posts. |
| ISR | ISR serves a static page and regenerates it in the background after a set number of seconds. | Use ISR for content that changes sometimes: product catalogues, news lists. |
| SSR (dynamic) | SSR renders the page on the server for every request. | Use SSR for per-user or always-fresh data: dashboards, search results, carts. |
| CSR | CSR renders in the browser after the JavaScript loads (`"use client"` + `useEffect`). | Use CSR for private, highly interactive parts that need no SEO, such as an editor. |

In the App Router these are not separate APIs: a page is **static by default**, and it becomes ISR with `revalidate`, SSR when it reads request data, and SSG for dynamic routes with `generateStaticParams`. The build output below is from Next.js 16.4.3 without Cache Components.

```tsx
// app/render/static/page.tsx — SSG: no request data
export default function Page() {
  return <p>Built at {new Date().toISOString()}</p>;
}

// app/render/isr/page.tsx — ISR: regenerate at most every 60 seconds
export const revalidate = 60;
export default function Page() {
  return <p>Generated at {new Date().toISOString()}</p>;
}

// app/render/ssr/page.tsx — SSR: reading cookies makes the route dynamic
import { cookies } from "next/headers";
export default async function Page() {
  const theme = (await cookies()).get("theme")?.value ?? "light";
  return <p>Rendered at {new Date().toISOString()} with theme {theme}</p>;
}

// app/render/posts/[id]/page.tsx — SSG for a dynamic route
export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }];
}
```

```text tab="next build"
Route (app)               Revalidate  Expire
├ ○ /render/isr                   1m      1y
├   /render/posts/[id]
│ ├ ● /render/posts/1
│ └ ● /render/posts/2
├ ƒ /render/ssr
├ ○ /render/static
○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

```text tab="Responses"
/render/static  (two requests)  Built at 2026-11-23T18:33:32.163Z      (same: built once)
                                Cache-Control: s-maxage=31536000
/render/ssr     (two requests)  Rendered at 2026-11-23T18:35:30.846Z
                                Rendered at 2026-11-23T18:35:31.959Z   (new on every request)
                                Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate
/render/isr                     x-nextjs-cache: HIT
                                Cache-Control: s-maxage=60, stale-while-revalidate=31535940
```

## Interview Questions {#interview-questions}

#### What are SSR, SSG, ISR and CSR? When would you use each?

**They differ in when and where the HTML is produced: SSG builds it once at build time, ISR builds it statically and regenerates it in the background after a time limit, SSR renders it on the server for every request, and CSR sends a near-empty page that JavaScript fills in the browser.**

Explained above: [SSR, SSG, ISR and CSR](#ssr-ssg-isr-and-csr-2)

## References {#references}

- [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation (`revalidate`, static and dynamic rendering), accessed 2026-11-24
- [Incremental Static Regeneration](https://nextjs.org/docs/app/guides/incremental-static-regeneration) and [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
