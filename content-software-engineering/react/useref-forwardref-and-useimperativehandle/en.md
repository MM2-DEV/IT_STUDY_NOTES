---
description: React notes on useRef, forwardRef and useImperativeHandle: useRef vs useState, Passing Refs to Children and forwardRef.
updated: 2026-11-24
layout: concepts
---

### useRef vs useState {#useref-vs-usestate}

**`useRef(initial)` returns a mutable object `{ current }` that keeps the same identity for the component's whole life; changing `ref.current` does not re-render the component. It is used to access DOM elements (focus, scroll, measure) and to keep values that must survive renders but are not shown on screen, such as timer IDs or the previous value.**

```jsx tab do="click:#btn,click:#btn,click:#btn"
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

function Clicker() {
  const [state, setState] = useState(0);
  const clicks = useRef(0); // survives renders, no re-render
  const inputRef = useRef(null); // a DOM ref
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  function handle() {
    clicks.current += 1;
    if (clicks.current % 2 === 0) setState(clicks.current); // re-render only on even clicks
  }
  console.log(
    "render: state =",
    state,
    "| ref =",
    clicks.current,
    "| focused:",
    document.activeElement === inputRef.current
  );
  return (
    <>
      <input ref={inputRef} />
      <button id="btn" onClick={handle}>
        click
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Clicker />);
```

```text tab=Output
render: state = 0 | ref = 0 | focused: false
render: state = 2 | ref = 2 | focused: true
```

| Basis | `useRef` | `useState` |
| --- | --- | --- |
| Re-render on change | Changing a ref does not re-render. | Changing state re-renders the component. |
| How to change | A ref is changed directly: `ref.current = x`. | State is changed with the setter function. |
| When the new value is visible | A ref's new value is visible immediately. | A state's new value is visible in the next render. |
| Use for | A ref is used for DOM nodes, timer IDs, previous values and instance variables. | State is used for data that is shown on screen. |

**Pitfall:** do not read or write `ref.current` during rendering (except to initialise it); the render must be pure. Read refs in effects and event handlers — the first render log above shows `focused: false` because the effect had not run yet.

### Passing Refs to Children and forwardRef {#passing-refs-to-children-and-forwardref}

**In React 19, a function component receives `ref` as an ordinary prop, so a parent can pass `ref={inputRef}` and the child puts it on its DOM element; before React 19, the child had to be wrapped in `forwardRef` to receive it. `useImperativeHandle` lets the child expose only selected methods instead of the whole DOM node.**

```jsx tab do="click:#focus"
import { useImperativeHandle, useRef } from "react";
import { createRoot } from "react-dom/client";

// React 19: ref is a normal prop
function TextInput({ ref, label }) {
  const inner = useRef(null);
  // expose a small API, not the DOM node
  useImperativeHandle(ref, () => ({
    focus: () => inner.current.focus(),
    clear: () => {
      inner.current.value = "";
    },
  }));
  return (
    <label>
      {label} <input ref={inner} defaultValue="draft" />
    </label>
  );
}

function Form() {
  const handle = useRef(null);
  function onFocus() {
    handle.current.clear();
    handle.current.focus();
    console.log(
      "methods:",
      Object.keys(handle.current).join(", "),
      "| value:",
      JSON.stringify(document.querySelector("input").value)
    );
  }
  return (
    <>
      <TextInput ref={handle} label="Name" />
      <button id="focus" onClick={onFocus}>
        focus
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Form />);
```

```text tab=Output
methods: focus, clear | value: ""
```

Use `useImperativeHandle` sparingly (focus, scroll, play/pause); most data should flow through props.

## Interview Questions {#interview-questions}

#### What is useRef? How is it different from useState?

**`useRef(initial)` returns a mutable object `{ current }` that keeps the same identity for the component's whole life; changing `ref.current` does not re-render the component. It is used to access DOM elements (focus, scroll, measure) and to keep values that must survive renders but are not shown on screen, such as timer IDs or the previous value.**

Explained above: [useRef vs useState](#useref-vs-usestate)

#### How do you pass a ref to a child component? What is forwardRef?

**In React 19, a function component receives `ref` as an ordinary prop, so a parent can pass `ref={inputRef}` and the child puts it on its DOM element; before React 19, the child had to be wrapped in `forwardRef` to receive it. `useImperativeHandle` lets the child expose only selected methods instead of the whole DOM node.**

Explained above: [Passing Refs to Children and forwardRef](#passing-refs-to-children-and-forwardref)

## References {#references}

- [useRef](https://react.dev/reference/react/useRef), [Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs) and [useImperativeHandle](https://react.dev/reference/react/useImperativeHandle) — React documentation, accessed 2026-11-23
- [React 19: ref as a prop](https://react.dev/blog/2024/12/05/react-19) — React blog, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
