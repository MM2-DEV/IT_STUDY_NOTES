---
description: React notes on useReducer: useReducer vs useState.
updated: 2026-11-24
layout: concepts
---

### useReducer vs useState {#usereducer-vs-usestate}

**`useReducer(reducer, initialState)` manages state through a pure function `reducer(state, action) => newState`: components `dispatch` actions that describe what happened, and the reducer decides how the state changes. Use it when the state has several related fields or many ways to change, or when the next state depends on the previous one in complex ways.**

```jsx tab do="click:#add,click:#add,click:#remove"
import { useReducer } from "react";
import { createRoot } from "react-dom/client";

// pure: no side effects, no mutation
function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      return {
        ...state,
        items: [...state.items, action.item],
        total: state.total + action.item.price,
      };
    case "remove":
      return {
        ...state,
        items: state.items.slice(0, -1),
        total: state.total - state.items.at(-1).price,
      };
    default:
      throw new Error(`Unknown action ${action.type}`);
  }
}

function Cart() {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });
  console.log(state.items.length, "items, total", state.total);
  return (
    <>
      <button
        id="add"
        onClick={() =>
          dispatch({ type: "add", item: { name: "pen", price: 20 } })
        }
      >
        add
      </button>
      <button id="remove" onClick={() => dispatch({ type: "remove" })}>
        remove
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Cart />);
```

```text tab=Output
0 items, total 0
1 items, total 20
2 items, total 40
1 items, total 20
```

| Basis | `useState` | `useReducer` |
| --- | --- | --- |
| Best for | `useState` is best for simple, independent values. | `useReducer` is best for complex state with many related updates. |
| Update logic | With `useState`, the update logic is spread across event handlers. | With `useReducer`, all update logic is in one testable reducer. |
| Testing | `useState` logic is tested through the component. | A reducer is a pure function that can be tested alone. |

`useReducer` + `useContext` gives a small Redux-like store without a library. Like `setState`, `dispatch` does not change the state immediately; the new state arrives in the next render.

## Interview Questions {#interview-questions}

#### What is useReducer, and when do you use it instead of useState?

**`useReducer(reducer, initialState)` manages state through a pure function `reducer(state, action) => newState`: components `dispatch` actions that describe what happened, and the reducer decides how the state changes. Use it when the state has several related fields or many ways to change, or when the next state depends on the previous one in complex ways.**

Explained above: [useReducer vs useState](#usereducer-vs-usestate)

## References {#references}

- [useContext](https://react.dev/reference/react/useContext) — React documentation, accessed 2026-11-23
- [useReducer](https://react.dev/reference/react/useReducer) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
