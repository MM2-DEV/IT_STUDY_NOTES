---
description: Next.js notes on Streaming and Suspense: Streaming with loading.tsx and Suspense.
updated: 2026-11-24
layout: concepts
---

### Streaming with loading.tsx and Suspense {#streaming-with-loading-tsx-and-suspense}

**Streaming sends the page's HTML in chunks: the server first sends the shell and the fallback of each `<Suspense>` boundary, then sends each suspended part as soon as its data is ready, so a slow query no longer blocks the whole page. `loading.tsx` is a shortcut that wraps the whole page segment in a Suspense boundary with that file as the fallback.**

```tsx
// app/render/stream/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";

async function SlowReviews() {
  await connection();                                    // render at request time
  await new Promise((r) => {                             // a slow API (2 s)
    setTimeout(r, 2000);
  });
  return <p>Reviews: 4.8 stars</p>;
}

export default function Page() {
  return (
    <main>
      <h1>Fountain Pen</h1>
      <Suspense fallback={<p>Loading reviews...</p>}>
        <SlowReviews />
      </Suspense>
    </main>
  );
}
```

```text tab="Arrival times"
  111 ms  Fountain Pen
  111 ms  Loading reviews
 2096 ms  Reviews: 4.8 stars
 2109 ms  response finished
```

1. The title and the fallback arrived after about 0.1 s; the reviews arrived in the **same response** about 2 s later and replaced the fallback.
2. **`loading.tsx` vs `<Suspense>`:** `loading.tsx` shows one loading state for the whole segment (also during navigation); `<Suspense>` gives finer control, one boundary per slow part.
3. Several boundaries stream **independently**; start their fetches in parallel, not one after another.
4. Streaming helps **Time to First Byte** and first paint; content inside Suspense is still in the HTML for SEO, because it arrives in the same response.

## Interview Questions {#interview-questions}

#### What is streaming? How do loading.tsx and Suspense work?

**Streaming sends the page's HTML in chunks: the server first sends the shell and the fallback of each `<Suspense>` boundary, then sends each suspended part as soon as its data is ready, so a slow query no longer blocks the whole page. `loading.tsx` is a shortcut that wraps the whole page segment in a Suspense boundary with that file as the fallback.**

Explained above: [Streaming with loading.tsx and Suspense](#streaming-with-loading-tsx-and-suspense)

## References {#references}

- [Streaming](https://nextjs.org/docs/app/guides/streaming) and [loading.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
