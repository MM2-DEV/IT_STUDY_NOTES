---
description: React notes on Flux, MobX, Zustand and Other Alternatives: The Flux Pattern, Zustand vs Redux.
updated: 2026-11-24
layout: concepts
---

### The Flux Pattern {#the-flux-pattern}

**Flux is the application architecture Facebook introduced with React, based on one-way data flow: a view dispatches an action, the dispatcher sends it to the stores, the stores update their data, and the views re-render from the stores — data never flows backwards. Redux is a simplified Flux with a single store and pure reducers.**

### Zustand vs Redux {#zustand-vs-redux}

**Zustand is a small, Hook-based state-management library: you create a store with `create()` that holds state and the functions that change it, and components read only the slices they need with a selector, so they re-render only when that slice changes — with no providers, actions or reducers.**

1. **Store:** `create((set) => ({ items: [], add: (item) => set((s) => ({ items: [...s.items, item] })) }))` defines the state and its update functions in one place.
2. **Selectors:** a component calls the store Hook with a selector, such as `useCart((s) => s.items.length)`, and re-renders only when that value changes.
3. **No provider:** the store is a module-level Hook, so no wrapping component is needed.
4. **Under the hood** it is the observer pattern plus React's `useSyncExternalStore` — the same idea as the small `createStore` shown on [Shared State Without Redux](/software-engineering/javascript/reliability-and-coordination-of-async-work#shared-state-without-redux).

| Choose Zustand when | Choose Redux Toolkit when |
| --- | --- |
| The app is small or medium and needs simple global state with little boilerplate. | The app is large, with many developers who benefit from strict patterns. |
| You want stores without providers and fine-grained selectors. | You need middleware, time-travel DevTools and a standard structure. |
| Server data is handled by TanStack Query. | You want RTK Query for data fetching and caching in the same store. |

**MobX** is another alternative that uses observable state and automatic tracking (mutable style); **Jotai** and **Recoil** use small "atoms" of state.

## Interview Questions {#interview-questions}

#### What is the Flux pattern?

**Flux is the application architecture Facebook introduced with React, based on one-way data flow: a view dispatches an action, the dispatcher sends it to the stores, the stores update their data, and the views re-render from the stores — data never flows backwards. Redux is a simplified Flux with a single store and pure reducers.**

Explained above: [The Flux Pattern](#the-flux-pattern)

#### What is Zustand, and when would you choose Redux over it?

**Zustand is a small, Hook-based state-management library: you create a store with `create()` that holds state and the functions that change it, and components read only the slices they need with a selector, so they re-render only when that slice changes — with no providers, actions or reducers.**

Explained above: [Zustand vs Redux](#zustand-vs-redux)

## References {#references}

- [Redux Essentials: Redux Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-23
- [Zustand](https://zustand.docs.pmnd.rs/) — Zustand documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
