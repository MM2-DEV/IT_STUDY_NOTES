---
description: React notes on What Triggers a Re-render: Causes of a Re-render, Render Phase vs Commit Phase.
updated: 2026-11-24
layout: concepts
---

### Causes of a Re-render {#causes-of-a-re-render}

**A component re-renders when its state changes, when its parent re-renders, or when a context it reads changes; by default, when a parent re-renders, all its children re-render too — even if their props did not change — unless they are memoised.**

```jsx tab do="click:#inc"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function Child({ label }) {
  console.log("render Child", label);
  return <p>{label}</p>;
}

function Parent() {
  const [count, setCount] = useState(0);
  console.log("render Parent", count);
  return (
    <>
      <button id="inc" onClick={() => setCount(count + 1)}>
        +
      </button>
      <Child label="static" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Parent />);
```

```text tab=Output
render Parent 0
render Child static
render Parent 1
render Child static
```

`Child`'s props never changed, yet it rendered again with its parent. **Re-rendering** means calling the component function again; it does not necessarily change the DOM — React commits only real differences.

### Render Phase vs Commit Phase {#render-phase-vs-commit-phase}

**In the render phase React calls your components and compares the result with the previous tree; it must be pure and can be paused or thrown away. In the commit phase React applies the changes to the DOM, updates refs and then runs layout effects and effects; it is synchronous and cannot be interrupted.**

| Basis | Render phase | Commit phase |
| --- | --- | --- |
| What happens | In the render phase, components run and the new tree is diffed. | In the commit phase, the DOM is updated and effects run. |
| Side effects allowed | The render phase must be pure: no side effects. | The commit phase is where side effects belong (`useEffect`, `useLayoutEffect`). |
| Interruptible | The render phase can be paused and restarted. | The commit phase runs all at once. |

**Mounting** is the first render and commit of a component, **updating** is every later re-render, and **unmounting** is its removal (when effect clean-ups run).

## Interview Questions {#interview-questions}

#### What causes a component to re-render? Does a parent re-render its children?

**A component re-renders when its state changes, when its parent re-renders, or when a context it reads changes; by default, when a parent re-renders, all its children re-render too — even if their props did not change — unless they are memoised.**

Explained above: [Causes of a Re-render](#causes-of-a-re-render)

#### What is the difference between the render phase and the commit phase?

**In the render phase React calls your components and compares the result with the previous tree; it must be pure and can be paused or thrown away. In the commit phase React applies the changes to the DOM, updates refs and then runs layout effects and effects; it is synchronous and cannot be interrupted.**

Explained above: [Render Phase vs Commit Phase](#render-phase-vs-commit-phase)

## References {#references}

- [Render and Commit](https://react.dev/learn/render-and-commit) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
