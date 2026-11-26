---
description: Next.js notes on Parallel and Sequential Fetching: Sequential vs Parallel Fetching.
updated: 2026-11-24
layout: concepts
---

### Sequential vs Parallel Fetching {#sequential-vs-parallel-fetching}

**Sequential fetching awaits one request before starting the next, so the times add up — use it only when a request needs the result of the previous one; parallel fetching starts independent requests together and waits for all of them with `Promise.all`, so the total time is that of the slowest request.**

```tsx tab="Sequential"
const user = await get("/user");        // 500 ms
const orders = await get("/orders");    // starts only after user: +500 ms
const stats = await get("/stats");      // +500 ms
```

```tsx tab="Parallel"
const [user, orders, stats] = await Promise.all([   // all three start at once
  get("/user"),
  get("/orders"),
  get("/stats"),
]);
```

```text tab="Measured (each API takes 500 ms)"
Sequential: 1527 ms (3 responses)
Parallel: 522 ms (3 responses)
```

1. **Three independent APIs for one page:** start them together with `Promise.all`, or put each in its own component inside `<Suspense>` so each part streams when ready.
2. **One failure:** `Promise.all` rejects if any request fails; use `Promise.allSettled` when the page can still show the other parts.
3. **Truly dependent data** (a user's ID, then that user's orders) must be sequential; show a loading state for the second part.
4. **Avoiding unnecessary requests:** fetch on the server, rely on memoisation for repeated calls, cache stable data, and do not fetch in `useEffect` what a Server Component can fetch once.

## Interview Questions {#interview-questions}

#### What is the difference between sequential and parallel fetching? Why use Promise.all()?

**Sequential fetching awaits one request before starting the next, so the times add up — use it only when a request needs the result of the previous one; parallel fetching starts independent requests together and waits for all of them with `Promise.all`, so the total time is that of the slowest request.**

Explained above: [Sequential vs Parallel Fetching](#sequential-vs-parallel-fetching)

## References {#references}

- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data) — Next.js documentation (server and client fetching, sequential and parallel fetching), accessed 2026-11-24
- [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) — Next.js documentation (cache options, memoization), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
