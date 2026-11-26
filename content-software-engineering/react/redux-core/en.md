---
description: React notes on Redux Core: Redux and Its Core Principles.
updated: 2026-11-24
layout: concepts
---

### Redux and Its Core Principles {#redux-and-its-core-principles}

**Redux is a library for managing global application state in one predictable place: the whole state lives in a single store, the only way to change it is to dispatch an action (a plain object describing what happened), and pure reducer functions compute the new state from the old state and the action.**

1. **Single source of truth:** the whole global state is one object in one store.
2. **State is read-only:** it changes only by dispatching actions.
3. **Changes are made with pure functions:** a reducer takes `(state, action)` and returns a **new** state, with no side effects and no mutation.

```js tab
// A tiny Redux-style store in plain JavaScript (the idea behind Redux)
function createStore(reducer) {
  let state = reducer(undefined, { type: "@@init" });
  const listeners = new Set();
  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action); // the reducer computes the new state
      listeners.forEach((l) => l()); // subscribers (React components) are notified
      return action;
    },
    subscribe(l) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

// pure: returns a NEW object
function cartReducer(state = { items: [] }, action) {
  switch (action.type) {
    case "cart/added":
      return { ...state, items: [...state.items, action.payload] };
    case "cart/cleared":
      return { ...state, items: [] };
    default:
      return state;
  }
}

const store = createStore(cartReducer);
store.subscribe(() => console.log("state:", JSON.stringify(store.getState())));
store.dispatch({ type: "cart/added", payload: "pen" });
store.dispatch({ type: "cart/added", payload: "book" });
store.dispatch({ type: "cart/cleared" });
```

```text tab=Output
state: {"items":["pen"]}
state: {"items":["pen","book"]}
state: {"items":[]}
```

**What happens on `dispatch(action)`:** the action passes through middleware, the root reducer computes the new state, the store saves it and notifies subscribers, and with React Redux only components whose **selected** data changed re-render. A reducer must never dispatch actions or perform side effects.

## Interview Questions {#interview-questions}

#### What is Redux? What are its core principles?

**Redux is a library for managing global application state in one predictable place: the whole state lives in a single store, the only way to change it is to dispatch an action (a plain object describing what happened), and pure reducer functions compute the new state from the old state and the action.**

Explained above: [Redux and Its Core Principles](#redux-and-its-core-principles)

## References {#references}

- [Redux Essentials, Part 1: Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-24
- [Middleware](https://redux.js.org/understanding/history-and-design/middleware) — Redux documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
