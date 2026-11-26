---
description: JavaScript notes on Data Loading and User Input: Processing and Displaying 10,000 Records, Optimizing Search-as-You-Type, Cancelling Requests and Preventing Race Conditions, Preventing Multiple Form Submissions.
updated: 2026-11-24
layout: concepts
---

### Processing and Displaying 10,000 Records {#processing-and-displaying-10-000-records}

**Avoid rendering or processing everything at once on the main thread: ask the API for pages (server-side pagination, filtering and sorting), render only the visible rows with virtualization, process large data in chunks or in a Web Worker, and use efficient lookups (`Map`/`Set`) instead of nested loops.**

1. **Do not fetch everything if you do not need it:** use pagination or infinite scrolling, and let the server filter and sort.
2. **Virtualize the list:** render only the 20–50 rows that are visible and recycle them while scrolling (libraries: TanStack Virtual, react-window; data grids such as AG Grid do it automatically). Rendering 10,000 DOM rows is the main cause of slowness.
3. **Process in chunks** so the page stays responsive, or move heavy work to a **Web Worker**:

```js tab
// Process a large array in chunks, yielding to the event loop between chunks
function processInChunks(items, handle, chunkSize = 2000) {
  return new Promise((resolve) => {
    let index = 0,
      chunks = 0;
    function nextChunk() {
      const end = Math.min(index + chunkSize, items.length);
      for (; index < end; index++) handle(items[index]);
      chunks++;
      if (index < items.length) {
        setTimeout(nextChunk, 0); // let clicks and rendering happen
      } else {
        resolve(chunks);
      }
    }
    nextChunk();
  });
}
const records = Array.from({ length: 10_000 }, (_, i) => ({
  id: i,
  amount: i % 100,
}));
let total = 0;
setTimeout(() => {
  console.log("other work ran between the chunks");
}, 0);
processInChunks(records, (r) => (total += r.amount)).then((chunks) => {
  console.log(`total ${total} in ${chunks} chunks`);
});
```

```text tab=Output
other work ran between the chunks
total 495000 in 5 chunks
```

1. **Index data once:** build a `Map` by ID instead of calling `find` inside loops.

### Optimizing Search-as-You-Type {#optimizing-search-as-you-type}

**Debounce the input so that the request is sent only after the user stops typing (for example 300 ms), ignore very short queries, cancel the previous request when a new one starts (and ignore stale responses), and cache results of earlier queries.**

1. **Debounce** the handler (`debounce` on [Debouncing, Throttling and Optimization Techniques](/software-engineering/javascript/debouncing-throttling-and-optimization-techniques)): typing "react" sends one request instead of five.
2. **Minimum length:** do not search for fewer than 2–3 characters.
3. **Cancel or ignore old requests** (next question), so that a slow old response cannot overwrite the new results.
4. **Cache** results by query in a `Map`, so going back to an earlier query is instant (data-fetching libraries such as TanStack Query and RTK Query do this).

### Cancelling Requests and Preventing Race Conditions {#cancelling-requests-and-preventing-race-conditions}

**Create an `AbortController` for each request and pass its `signal` to `fetch`; before starting a new search, call `abort()` on the previous controller, so the old request is cancelled and its promise rejects with an `AbortError`, which you ignore. This also prevents the race condition in which an older, slower response arrives last and overwrites the newer results.**

```js tab
// A fake search API that supports cancellation, like fetch(url, { signal })
function searchApi(query, { signal } = {}) {
  return new Promise((resolve, reject) => {
    const delay = 100 - query.length * 15; // shorter queries answer more slowly
    const timer = setTimeout(() => {
      resolve(`results for "${query}"`);
    }, delay);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}
// Without protection: an older, slower response overwrites the newer one (a race condition)
let shownNaive;
for (const q of ["r", "re", "rea"]) searchApi(q).then((r) => (shownNaive = r));

// With AbortController: each new search cancels the previous request
let controller, shownSafe;
async function search(q) {
  controller?.abort();
  controller = new AbortController();
  try {
    shownSafe = await searchApi(q, { signal: controller.signal });
  } catch (e) {
    if (e.name !== "AbortError") throw e; // ignore cancelled requests
  }
}
for (const q of ["r", "re", "rea"]) search(q);
setTimeout(() => {
  console.log("naive shows:", shownNaive, "| safe shows:", shownSafe);
}, 200);
```

```text tab=Output
naive shows: results for "r" | safe shows: results for "rea"
```

**A race condition** happens when the result depends on the timing of asynchronous operations: here the request for "r" was the slowest, so without cancellation it finished last and the screen showed results for "r" while the input said "rea".

**Ways to prevent race conditions:**

1. **Cancel** the previous request with `AbortController` (best: it also saves bandwidth).
2. **Ignore stale responses:** keep a request counter or the latest query, and apply a response only if it belongs to the latest request. In a React `useEffect`, set an `ignore` flag in the clean-up function.
3. **Serialise** operations that must not overlap (a queue, or the single-flight pattern below).

### Preventing Multiple Form Submissions {#preventing-multiple-form-submissions}

**Block a second submission while the first is still in progress: disable the submit button and show a loading state, guard the handler with an "in progress" flag (or reuse the pending promise), and protect the server with an idempotency key or a unique constraint, because the client can always be bypassed.**

```js tab
// Prevent duplicate submissions: ignore calls while a submission is in progress
function singleFlight(asyncFn) {
  let pending = null;
  return (...args) => {
    if (pending) return pending; // reuse the running request
    pending = asyncFn(...args).finally(() => {
      pending = null;
    });
    return pending;
  };
}
let requests = 0;
const saveOrder = singleFlight(async (order) => {
  requests++;
  await new Promise((r) => setTimeout(r, 50));
  return `order ${order.id} saved`;
});
Promise.all([saveOrder({ id: 7 }), saveOrder({ id: 7 }), saveOrder({ id: 7 })]) // three fast clicks
  .then((r) => {
    console.log(r[0], "| requests sent:", requests);
  });
```

```text tab=Output
order 7 saved | requests sent: 1
```

1. **UI:** set `disabled` on the button (and `aria-busy`) while submitting, and re-enable it in `finally` so that an error does not leave it disabled.
2. **Handler guard:** the single-flight wrapper above sends one request for three quick clicks. (React Hook Form exposes `isSubmitting`; React 19's `useActionState` gives a pending flag.)
3. **Server:** send an **idempotency key** (a unique ID generated per form submission) so that the server can recognise and ignore a repeat, and use database unique constraints — this also protects against network retries.

## Interview Questions {#interview-questions}

#### Your API returns 10,000 records. How would you process and display them efficiently?

**Avoid rendering or processing everything at once on the main thread: ask the API for pages (server-side pagination, filtering and sorting), render only the visible rows with virtualization, process large data in chunks or in a Web Worker, and use efficient lookups (`Map`/`Set`) instead of nested loops.**

Explained above: [Processing and Displaying 10,000 Records](#processing-and-displaying-10-000-records)

#### A search input sends an API request on every keystroke. How would you optimize it?

**Debounce the input so that the request is sent only after the user stops typing (for example 300 ms), ignore very short queries, cancel the previous request when a new one starts (and ignore stale responses), and cache results of earlier queries.**

Explained above: [Optimizing Search-as-You-Type](#optimizing-search-as-you-type)

#### How would you cancel an ongoing API request when the user changes the search keyword? How do you prevent race conditions?

**Create an `AbortController` for each request and pass its `signal` to `fetch`; before starting a new search, call `abort()` on the previous controller, so the old request is cancelled and its promise rejects with an `AbortError`, which you ignore. This also prevents the race condition in which an older, slower response arrives last and overwrites the newer results.**

Explained above: [Cancelling Requests and Preventing Race Conditions](#cancelling-requests-and-preventing-race-conditions)

#### How would you prevent multiple form submissions?

**Block a second submission while the first is still in progress: disable the submit button and show a loading state, guard the handler with an "in progress" flag (or reuse the pending promise), and protect the server with an idempotency key or a unique constraint, because the client can always be bypassed.**

Explained above: [Preventing Multiple Form Submissions](#preventing-multiple-form-submissions)

## References {#references}

- [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) — MDN Web Docs, accessed 2026-11-23
- [Virtualize large lists](https://web.dev/articles/virtualize-long-lists-react-window) — web.dev, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit (coding problems), accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (coding exercises), accessed 2026-11-23
