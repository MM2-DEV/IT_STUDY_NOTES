---
description: React notes on General Optimization Techniques: Ways to Optimise a React Application.
updated: 2026-11-24
layout: concepts
---

### Ways to Optimise a React Application {#ways-to-optimise-a-react-application}

**Measure first with the React DevTools Profiler and Lighthouse, then fix the real cause: render less (state colocation, memoisation, stable props), do less work per render (memoise expensive calculations, move heavy work off the main thread), load less code (code splitting, lazy loading), and render fewer DOM nodes (virtualisation).**

1. **Find the problem:** the React DevTools **Profiler** records which components rendered, how long each took and why ("props changed", "hooks changed"); the browser Performance panel shows long tasks.
2. **State colocation:** keep state in the lowest component that needs it, so updates re-render a small subtree.
3. **Memoisation:** `React.memo`, `useMemo` and `useCallback` where profiling shows wasted renders (see [useMemo, useCallback and React memo](/software-engineering/react/usememo-usecallback-and-react-memo)).
4. **Expensive work:** memoise it with `useMemo`; keep typing responsive with `useTransition`/`useDeferredValue`; move very heavy work into a Web Worker.
5. **Load less:** code-split routes and heavy components with `React.lazy`; analyse the bundle.
6. **Large lists:** virtualise.

**Initial-render vs update performance:** initial rendering depends mainly on bundle size, data loading and server rendering; update performance depends on how many components re-render and how expensive they are.

**Common anti-patterns:** defining components inside components, using the array index as key in dynamic lists, storing derived data in state, a huge single context, `useEffect` chains that set state, and creating new objects/functions as props for memoised children.

## Interview Questions {#interview-questions}

#### How do you optimise a React application?

**Measure first with the React DevTools Profiler and Lighthouse, then fix the real cause: render less (state colocation, memoisation, stable props), do less work per render (memoise expensive calculations, move heavy work off the main thread), load less code (code splitting, lazy loading), and render fewer DOM nodes (virtualisation).**

Explained above: [Ways to Optimise a React Application](#ways-to-optimise-a-react-application)

## References {#references}

- [lazy](https://react.dev/reference/react/lazy) — React documentation, accessed 2026-11-23
- [React Developer Tools](https://react.dev/learn/react-developer-tools) and [Profiler](https://react.dev/reference/react/Profiler) — React documentation, accessed 2026-11-23
- [Virtualize large lists with react-window](https://web.dev/articles/virtualize-long-lists-react-window) — web.dev, accessed 2026-11-23
- [TanStack Virtual](https://tanstack.com/virtual/latest) — TanStack documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
