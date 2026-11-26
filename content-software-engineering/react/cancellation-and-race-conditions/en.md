---
description: React notes on Cancellation and Race Conditions: Cancelling Requests and Preventing Race Conditions.
updated: 2026-11-24
layout: concepts
---

### Cancelling Requests and Preventing Race Conditions {#cancelling-requests-and-preventing-race-conditions}

**Create an `AbortController` in the effect, pass its `signal` to `fetch`, and call `controller.abort()` in the clean-up, so that when the input changes (or the component unmounts) the previous request is cancelled and its late response can never overwrite newer data; combine it with debouncing for search inputs.**

```jsx
useEffect(() => {
  if (query.length < 2) return;
  const controller = new AbortController();
  // debounce 300 ms
  const timer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
        signal: controller.signal,
      });
      setResults(await res.json());
    } catch (e) {
      if (e.name !== "AbortError") setError(e);
    }
  }, 300);
  // cancel the old timer and request
  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [query]);
```

The race condition itself (an older, slower response winning) is demonstrated on [Cancelling Requests and Preventing Race Conditions](/software-engineering/javascript/data-loading-and-user-input#cancelling-requests-and-preventing-race-conditions). Data-fetching libraries cancel or ignore outdated requests automatically.

## Interview Questions {#interview-questions}

#### How do you cancel requests and prevent race conditions in React?

**Create an `AbortController` in the effect, pass its `signal` to `fetch`, and call `controller.abort()` in the clean-up, so that when the input changes (or the component unmounts) the previous request is cancelled and its late response can never overwrite newer data; combine it with debouncing for search inputs.**

Explained above: [Cancelling Requests and Preventing Race Conditions](#cancelling-requests-and-preventing-race-conditions)

## References {#references}

- [Synchronizing with Effects: fetching data](https://react.dev/learn/synchronizing-with-effects#fetching-data) — React documentation, accessed 2026-11-24
- [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) — MDN Web Docs, accessed 2026-11-24
- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — MDN Web Docs, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
