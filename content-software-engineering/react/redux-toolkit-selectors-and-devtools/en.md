---
description: React notes on Redux Toolkit, Selectors and DevTools: Redux Toolkit vs Classic Redux, Selectors and Memoised Selectors.
updated: 2026-11-24
layout: concepts
---

### Redux Toolkit vs Classic Redux {#redux-toolkit-vs-classic-redux}

**Redux Toolkit (RTK) is the official, recommended way to write Redux: `configureStore` creates the store with good defaults (DevTools, thunk middleware, development checks), and `createSlice` generates a slice's reducer and action creators from one definition, letting you write "mutating" update code that the Immer library turns into safe immutable updates.**

| Basis | Classic Redux | Redux Toolkit |
| --- | --- | --- |
| Boilerplate | Classic Redux needs separate action types, action creators and switch reducers (as on [Redux Core](/software-engineering/react/redux-core)). | `createSlice` generates the actions and the reducer together. |
| Immutable updates | Classic Redux needs manual copying with spread. | RTK uses Immer, so `state.items.push(x)` inside a slice is safe. |
| Store setup | Classic Redux needs manual middleware and DevTools setup. | `configureStore` adds DevTools, thunk and checks for mutation and non-serialisable values. |
| Async and data fetching | Classic Redux needs extra libraries. | RTK includes `createAsyncThunk` and RTK Query. |

### Selectors and Memoised Selectors {#selectors-and-memoised-selectors}

**A selector is a function that reads or derives data from the store state (`state => state.cart.items`); a memoised selector (`createSelector` in Redux Toolkit) remembers its last inputs and result, so it recalculates only when the inputs change and returns the same reference otherwise — avoiding repeated work and unnecessary re-renders.**

```js tab
// what createSelector does, simplified
function memoizeSelector(input, compute) {
  let lastInput, lastResult;
  return (state) => {
    const value = input(state);
    if (value !== lastInput) {
      lastInput = value;
      lastResult = compute(value);
    }
    return lastResult;
  };
}

const selectTotal = memoizeSelector(
  (s) => s.cart.items,
  (items) => {
    console.log("computing total");
    return items.reduce((sum, i) => sum + i.price, 0);
  }
);

const state = {
  cart: { items: [{ price: 20 }, { price: 350 }] },
  ui: { theme: "dark" },
};

console.log(selectTotal(state));
console.log(selectTotal({ ...state, ui: { theme: "light" } })); // items unchanged: cached
console.log(selectTotal({ ...state, cart: { items: [{ price: 5 }] } }));
```

```text tab=Output
computing total
370
370
computing total
5
```

**Preventing Redux re-renders:** select the smallest piece of state each component needs; never return a new object or array from a plain selector (for example `state => state.items.filter(…)` creates a new array on every action, so the component re-renders every time); use memoised selectors; and keep state normalised. Debug with the Redux DevTools and the React Profiler.

## Interview Questions {#interview-questions}

#### What is Redux Toolkit? How is it different from classic Redux?

**Redux Toolkit (RTK) is the official, recommended way to write Redux: `configureStore` creates the store with good defaults (DevTools, thunk middleware, development checks), and `createSlice` generates a slice's reducer and action creators from one definition, letting you write "mutating" update code that the Immer library turns into safe immutable updates.**

Explained above: [Redux Toolkit vs Classic Redux](#redux-toolkit-vs-classic-redux)

#### What are selectors? Why memoise them?

**A selector is a function that reads or derives data from the store state (`state => state.cart.items`); a memoised selector (`createSelector` in Redux Toolkit) remembers its last inputs and result, so it recalculates only when the inputs change and returns the same reference otherwise — avoiding repeated work and unnecessary re-renders.**

Explained above: [Selectors and Memoised Selectors](#selectors-and-memoised-selectors)

## References {#references}

- [Redux Essentials, Part 1: Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-24
- [Why Redux Toolkit is How To Use Redux Today](https://redux.js.org/introduction/why-rtk-is-redux-today) — Redux documentation, accessed 2026-11-24
- [Deriving Data with Selectors](https://redux.js.org/usage/deriving-data-selectors) — Redux documentation, accessed 2026-11-24
- [Middleware](https://redux.js.org/understanding/history-and-design/middleware) — Redux documentation, accessed 2026-11-24
- [createAsyncThunk](https://redux-toolkit.js.org/api/createAsyncThunk) — Redux Toolkit documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
