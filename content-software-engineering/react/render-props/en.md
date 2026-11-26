---
description: React notes on Render Props: The Render Props Pattern.
updated: 2026-11-24
layout: concepts
---

### The Render Props Pattern {#the-render-props-pattern}

**A render prop is a prop whose value is a function that a component calls to decide what to render, passing it some internal state; it lets a component share behaviour while the caller controls the markup — Hooks have replaced most uses, but the pattern still appears in libraries.**

```jsx tab
import { createRoot } from "react-dom/client";

// shares the looping/empty logic
function DataList({ items, render }) {
  if (items.length === 0) return <p>No data</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{render(item)}</li>
      ))}
    </ul>
  );
}

const root = document.getElementById("root");
createRoot(root).render(
  <DataList
    items={[{ id: 1, name: "Pen", price: 20 }]}
    render={(p) => (
      <b>
        {p.name} - ৳{p.price}
      </b>
    )}
  />
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<ul><li><b>Pen - ৳20</b></li></ul>
```

**Do Hooks replace HOCs and render props?** For sharing stateful logic, yes — custom Hooks are simpler. Render props are still useful when the caller must control the markup (for example, a list or table component's cell rendering).

## Interview Questions {#interview-questions}

#### What is the render props pattern?

**A render prop is a prop whose value is a function that a component calls to decide what to render, passing it some internal state; it lets a component share behaviour while the caller controls the markup — Hooks have replaced most uses, but the pattern still appears in libraries.**

Explained above: [The Render Props Pattern](#the-render-props-pattern)

## References {#references}

- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) — React documentation, accessed 2026-11-23
- [Higher-Order Components](https://legacy.reactjs.org/docs/higher-order-components.html) and [Render Props](https://legacy.reactjs.org/docs/render-props.html) — React legacy documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
