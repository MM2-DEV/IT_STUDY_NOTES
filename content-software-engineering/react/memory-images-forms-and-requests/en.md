---
description: React notes on Memory, Images, Forms and Requests: Memory Leaks and Their Prevention, Optimising Images, Large Forms and API Requests.
updated: 2026-11-24
layout: concepts
---

### Memory Leaks and Their Prevention {#memory-leaks-and-their-prevention}

**Leaks come from work that continues after a component unmounts — timers, subscriptions, event listeners on `window`/`document`, WebSockets and in-flight requests — and from long-lived references (global caches, stores) that keep removed data alive; the fix is to undo every side effect in the `useEffect` clean-up function.**

```jsx
useEffect(() => {
  const id = setInterval(poll, 5000);
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", onResize);
  const controller = new AbortController();
  fetch(url, { signal: controller.signal });
  // undo everything on unmount or before re-running
  return () => {
    clearInterval(id);
    window.removeEventListener("resize", onResize);
    controller.abort();
  };
}, [url]);
```

Find leaks with heap snapshots in Chrome DevTools (see [Memory and Garbage Collection](/software-engineering/javascript/memory-and-garbage-collection#finding-memory-leaks)).

### Optimising Images, Large Forms and API Requests {#optimising-images-large-forms-and-api-requests}

**Serve images in modern formats (WebP/AVIF) at the right size with `srcset`, lazy-load them below the fold and reserve their space (width and height) to avoid layout shift; for large forms, use uncontrolled inputs with React Hook Form so typing does not re-render the whole form; and avoid unnecessary API requests with debouncing, caching (RTK Query, TanStack Query) and request cancellation.**

1. **Images:** `<img loading="lazy" width height srcSet>` or the Next.js `<Image>` component, which does this automatically.
2. **Forms:** React Hook Form keeps values in the DOM (refs) and re-renders only fields with errors; split huge forms into sections or steps.
3. **Requests:** debounce search (300 ms), cache server data and de-duplicate identical requests, cancel outdated requests with `AbortController`, and fetch in parallel instead of in waterfalls.
4. **Debounce vs throttle:** debounce runs once after events stop (search box); throttle runs at most once per interval during events (scroll).

## Interview Questions {#interview-questions}

#### What causes memory leaks in React, and how do you prevent them?

**Leaks come from work that continues after a component unmounts — timers, subscriptions, event listeners on `window`/`document`, WebSockets and in-flight requests — and from long-lived references (global caches, stores) that keep removed data alive; the fix is to undo every side effect in the `useEffect` clean-up function.**

Explained above: [Memory Leaks and Their Prevention](#memory-leaks-and-their-prevention)

#### How do you optimise images, large forms and API requests?

**Serve images in modern formats (WebP/AVIF) at the right size with `srcset`, lazy-load them below the fold and reserve their space (width and height) to avoid layout shift; for large forms, use uncontrolled inputs with React Hook Form so typing does not re-render the whole form; and avoid unnecessary API requests with debouncing, caching (RTK Query, TanStack Query) and request cancellation.**

Explained above: [Optimising Images, Large Forms and API Requests](#optimising-images-large-forms-and-api-requests)

## References {#references}

- [Optimize images](https://web.dev/learn/performance/image-performance) — web.dev, accessed 2026-11-23
- [React Hook Form](https://react-hook-form.com/) — React Hook Form documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
