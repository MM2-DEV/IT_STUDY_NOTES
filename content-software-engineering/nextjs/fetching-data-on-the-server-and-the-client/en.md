---
description: Next.js notes on Fetching Data on the Server and the Client: Server-Side and Client-Side Fetching.
updated: 2026-11-24
layout: concepts
---

### Server-Side and Client-Side Fetching {#server-side-and-client-side-fetching}

**In the App Router you fetch data mainly in Server Components: the component is `async` and `await`s `fetch`, an ORM or a database directly, so the data and secrets stay on the server and the HTML arrives complete. Fetch on the client only for data that depends on browser interaction or must update live — either by passing a promise from a Server Component to a Client Component and reading it with `use()`, or with `useEffect` or a data library.**

| Basis | Server-side fetching | Client-side fetching |
| --- | --- | --- |
| Where it runs | Server-side fetching runs in a Server Component, Route Handler or Server Action. | Client-side fetching runs in the browser after the page loads. |
| Secrets | Server-side fetching can use API keys and database connections safely. | Client-side fetching must call a public API and can never hold secrets. |
| First load | With server-side fetching, the data is already in the HTML (good for SEO). | With client-side fetching, the user first sees a loading state. |
| Use for | Use server-side fetching for page content, lists and details. | Use client-side fetching for live updates, infinite scroll and data after user input. |

```tsx
// app/data/client/page.tsx — a Server Component starts the request
import { Suspense } from "react";
import { Stats } from "./Stats";

export default function Page() {
  const statsPromise = getStats();                 // start on the server, do not await
  return (
    <Suspense fallback={<p>Loading stats...</p>}>
      <Stats statsPromise={statsPromise} />
    </Suspense>
  );
}

// app/data/client/Stats.tsx — a Client Component reads it
"use client";
import { use } from "react";

export function Stats({ statsPromise }: { statsPromise: Promise<{ orders: number }> }) {
  const stats = use(statsPromise);                 // suspends until the server data arrives
  return <p>Orders today: {stats.orders}</p>;
}
```

```text tab="HTML received"
Loading stats...            (sent first, with the page shell)
Orders today: 42            (streamed in the same response when getStats() resolved)
```

`fetch` in Server Components is **not cached by default** (since Next.js 15); `GET` requests with the same URL and options are only **memoised** within one render (see Caching Layers).

## Interview Questions {#interview-questions}

#### How do you fetch data in Next.js? Server-side or client-side fetching?

**In the App Router you fetch data mainly in Server Components: the component is `async` and `await`s `fetch`, an ORM or a database directly, so the data and secrets stay on the server and the HTML arrives complete. Fetch on the client only for data that depends on browser interaction or must update live — either by passing a promise from a Server Component to a Client Component and reading it with `use()`, or with `useEffect` or a data library.**

Explained above: [Server-Side and Client-Side Fetching](#server-side-and-client-side-fetching)

## References {#references}

- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data) — Next.js documentation (server and client fetching, sequential and parallel fetching), accessed 2026-11-24
- [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) — Next.js documentation (cache options, memoization), accessed 2026-11-24
- [Caching](https://nextjs.org/docs/app/getting-started/caching) and [Caching and Revalidating (Previous Model)](https://nextjs.org/docs/app/guides/caching-without-cache-components) — Next.js documentation, accessed 2026-11-24
- [use](https://react.dev/reference/react/use) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
