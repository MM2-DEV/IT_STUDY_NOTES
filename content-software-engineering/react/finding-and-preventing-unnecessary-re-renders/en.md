---
description: React notes on Finding and Preventing Unnecessary Re-renders.
updated: 2026-11-24
layout: concepts
---

### Finding and Preventing Unnecessary Re-renders {#finding-and-preventing-unnecessary-re-renders-2}

**First measure with the React DevTools Profiler (and "Highlight updates when components render") to find components that render often or slowly; then fix the cause — move state down to where it is used, pass stable props (`useCallback`, `useMemo`), wrap expensive children in `React.memo`, split contexts, and virtualise long lists.**

1. **Move state down:** if only one part of the page uses a piece of state, put the state in that part, so the rest does not re-render.
2. **Pass children as props:** a component that wraps `{children}` does not re-render those children when its own state changes.
3. **Stable props:** keep functions and objects stable with `useCallback`/`useMemo` when they are passed to memoised children.
4. **`React.memo`** for expensive children whose props rarely change.
5. **Context:** split a large context, or memoise its value, so that unrelated consumers do not re-render.
6. **Lists:** stable keys, and virtualisation for thousands of rows.

**A component that re-renders continuously** usually sets state during render, or has a `useEffect` that sets state with a dependency it changes itself (often an object or array created on every render). Check the effect's dependencies and the console for "Maximum update depth exceeded".

**Interview tip:** do not memoise everything — memoisation has its own cost; measure first. (The React Compiler can add memoisation automatically.)

## Interview Questions {#interview-questions}

#### How do you find and prevent unnecessary re-renders?

**First measure with the React DevTools Profiler (and "Highlight updates when components render") to find components that render often or slowly; then fix the cause — move state down to where it is used, pass stable props (`useCallback`, `useMemo`), wrap expensive children in `React.memo`, split contexts, and virtualise long lists.**

Explained above: [Finding and Preventing Unnecessary Re-renders](#finding-and-preventing-unnecessary-re-renders-2)

## References {#references}

- [memo](https://react.dev/reference/react/memo) — React documentation, accessed 2026-11-23
- [React Developer Tools](https://react.dev/learn/react-developer-tools) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
