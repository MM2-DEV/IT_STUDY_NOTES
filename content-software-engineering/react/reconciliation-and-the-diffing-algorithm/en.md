---
description: React notes on Reconciliation and the Diffing Algorithm: Reconciliation and the Diffing Rules, Components Defined Inside Other Components.
updated: 2026-11-24
layout: concepts
---

### Reconciliation and the Diffing Rules {#reconciliation-and-the-diffing-rules}

**Reconciliation is the process by which React compares the new element tree with the previous one to decide what to change in the DOM; to do this in O(n) time instead of O(n³), its diffing algorithm relies on two assumptions: elements of different types produce different trees, and keys identify which children are the same between renders.**

1. **Different type at the same position** (`<div>` → `<span>`, or `<A>` → `<B>`): React destroys the old subtree, including its **state**, and mounts a new one.
2. **Same type:** React keeps the DOM node and the component instance, and updates only the changed props.
3. **Lists:** children are matched by **key**; without stable keys, React matches by position.
4. **Changing a key** makes React treat the element as new: the old one is unmounted and a fresh one (with fresh state) is mounted.

### Components Defined Inside Other Components {#components-defined-inside-other-components}

**Because the inner component function is created again on every render of the outer component, so React sees a different component type each time, unmounts the old one and mounts a new one — losing its state and focus on every render. Define components at the top level of the module.**

```jsx tab do="type:#inner=abc,type:#outer=abc,click:#check"
import { useState } from "react";
import { createRoot } from "react-dom/client";

// defined at the top level
function Outside({ id }) {
  const [text, setText] = useState("");
  return (
    <input id={id} value={text} onChange={(e) => setText(e.target.value)} />
  );
}

function Form() {
  const [, setTick] = useState(0);
  // BUG: a new type every render
  function Inside({ id }) {
    const [text, setText] = useState("");
    return (
      <input
        id={id}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setTick((t) => t + 1);
        }}
      />
    );
  }
  const check = () =>
    console.log(
      "inner:",
      JSON.stringify(document.getElementById("inner").value),
      "| outer:",
      JSON.stringify(document.getElementById("outer").value)
    );
  return (
    <>
      <Inside id="inner" />
      <Outside id="outer" />
      <button id="check" onClick={check}>
        check
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Form />);
```

```text tab=Output
inner: "" | outer: "abc"
```

Typing in the inner input re-rendered `Form`, which created a new `Inside` type, so the input was remounted and lost each character.

## Interview Questions {#interview-questions}

#### What is reconciliation? What rules does the diffing algorithm follow?

**Reconciliation is the process by which React compares the new element tree with the previous one to decide what to change in the DOM; to do this in O(n) time instead of O(n³), its diffing algorithm relies on two assumptions: elements of different types produce different trees, and keys identify which children are the same between renders.**

Explained above: [Reconciliation and the Diffing Rules](#reconciliation-and-the-diffing-rules)

#### Why does defining a component inside another component cause bugs?

**Because the inner component function is created again on every render of the outer component, so React sees a different component type each time, unmounts the old one and mounts a new one — losing its state and focus on every render. Define components at the top level of the module.**

Explained above: [Components Defined Inside Other Components](#components-defined-inside-other-components)

## References {#references}

- [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) — React documentation (same type at the same position, keys, nested component definitions), accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
