---
description: React notes on Pure Components and React memo: React.memo vs PureComponent.
updated: 2026-11-24
layout: concepts
---

### React.memo vs PureComponent {#react-memo-vs-purecomponent}

**`React.memo(Component)` returns a version of a function component that skips re-rendering when its props are shallowly equal to the previous props; `PureComponent` does the same for class components. Both compare props by reference, so a new object or function prop every render defeats them.**

```jsx tab do="click:#inc"
import { memo, useCallback, useState } from "react";
import { createRoot } from "react-dom/client";

const Child = memo(function Child({ onSelect, label }) {
  console.log("render", label);
  return <p>{label}</p>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const stable = useCallback(() => {}, []); // same function every render
  return (
    <>
      <button id="inc" onClick={() => setCount(count + 1)}>
        {count}
      </button>
      <Child label="stable prop" onSelect={stable} />
      {/* a new function every render: */}
      <Child label="inline prop" onSelect={() => {}} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Parent />);
```

```text tab=Output
render stable prop
render inline prop
render inline prop
```

| Basis | `React.memo` | `PureComponent` |
| --- | --- | --- |
| Used with | `React.memo` is used with function components. | `PureComponent` is used with class components. |
| Compares | `React.memo` compares props (shallowly). | `PureComponent` compares props and state (shallowly). |
| Custom comparison | `React.memo` accepts a custom compare function as its second argument. | `PureComponent` uses `shouldComponentUpdate` for custom logic. |

**Note:** a memoised component still re-renders when its own state or a context it uses changes.

## Interview Questions {#interview-questions}

#### What is React.memo? How is it different from PureComponent?

**`React.memo(Component)` returns a version of a function component that skips re-rendering when its props are shallowly equal to the previous props; `PureComponent` does the same for class components. Both compare props by reference, so a new object or function prop every render defeats them.**

Explained above: [React.memo vs PureComponent](#react-memo-vs-purecomponent)

## References {#references}

- [memo](https://react.dev/reference/react/memo) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
