---
description: React notes on useState: useState and the Functional Updater, Immutable Updates of Objects and Arrays.
updated: 2026-11-24
layout: concepts
---

### useState and the Functional Updater {#usestate-and-the-functional-updater}

**`useState(initial)` returns `[value, setValue]`: a state variable that survives re-renders and a setter that stores a new value and re-renders the component. Passing a function to the setter (`setCount(c => c + 1)`) computes the new state from the latest pending value, which is required when several updates depend on each other.**

```jsx tab do="click:#plain,click:#fn"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function Counters() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  function addThreePlain() {
    // all three read the same a (0)
    setA(a + 1);
    setA(a + 1);
    setA(a + 1);
  }
  function addThreeUpdater() {
    // each gets the latest value
    setB((n) => n + 1);
    setB((n) => n + 1);
    setB((n) => n + 1);
  }
  console.log("a =", a, "| b =", b);
  return (
    <>
      <button id="plain" onClick={addThreePlain}>
        plain
      </button>
      <button id="fn" onClick={addThreeUpdater}>
        updater
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Counters />);
```

```text tab=Output
a = 0 | b = 0
a = 1 | b = 0
a = 1 | b = 3
```

1. **One click on "plain" gives 1, not 3:** in that render `a` is `0`, so all three calls schedule "set to 1".
2. **The updater gives 3:** React queues the three functions and runs them one after another.
3. **State updates are not applied immediately:** inside the same handler, `a` still has the old value after `setA`; the new value appears in the next render (the state is a "snapshot" per render).
4. **Lazy initial state:** `useState(() => expensiveCalc())` runs the calculation only on the first render.

### Immutable Updates of Objects and Arrays {#immutable-updates-of-objects-and-arrays}

**React detects changes by comparing references (`Object.is`), so mutating an object or array in place keeps the same reference — React may skip the re-render and other code sees inconsistent data; always create a new object or array with the change.**

```jsx tab do="click:#mutate,click:#copy"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function Cart() {
  const [items, setItems] = useState(["pen"]);
  // same array: no re-render
  const mutate = () => {
    items.push("book");
    setItems(items);
  };
  const copy = () => setItems([...items, "bag"]); // new array: re-render
  console.log("render:", items.join(", "));
  return (
    <>
      <button id="mutate" onClick={mutate}>
        mutate
      </button>
      <button id="copy" onClick={copy}>
        copy
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Cart />);
```

```text tab=Output
render: pen
render: pen, book, bag
```

The mutation did not re-render; the change only appeared later with the next real update. **Immutable patterns:**

| Change | Do this |
| --- | --- |
| Add an item | `setItems([...items, item])` |
| Remove an item | `setItems(items.filter((i) => i.id !== id))` |
| Update an item | `setItems(items.map((i) => (i.id === id ? { ...i, done: true } : i)))` |
| Update a nested object | `setUser({ ...user, address: { ...user.address, city } })` |

Avoid `push`, `splice`, `sort` and direct assignment on state; for deeply nested state, **Immer** (used by Redux Toolkit) lets you write "mutating" code that produces a new object safely.

## Interview Questions {#interview-questions}

#### What is useState, and how does the functional updater work?

**`useState(initial)` returns `[value, setValue]`: a state variable that survives re-renders and a setter that stores a new value and re-renders the component. Passing a function to the setter (`setCount(c => c + 1)`) computes the new state from the latest pending value, which is required when several updates depend on each other.**

Explained above: [useState and the Functional Updater](#usestate-and-the-functional-updater)

#### Why must state not be mutated? How do you update objects and arrays?

**React detects changes by comparing references (`Object.is`), so mutating an object or array in place keeps the same reference — React may skip the re-render and other code sees inconsistent data; always create a new object or array with the change.**

Explained above: [Immutable Updates of Objects and Arrays](#immutable-updates-of-objects-and-arrays)

## References {#references}

- [useState](https://react.dev/reference/react/useState), [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) and [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
