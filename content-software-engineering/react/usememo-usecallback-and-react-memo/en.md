---
description: React notes on useMemo, useCallback and React memo: useMemo vs useCallback vs React.memo.
updated: 2026-11-24
layout: concepts
---

### useMemo vs useCallback vs React.memo {#usememo-vs-usecallback-vs-react-memo}

**`useMemo(fn, deps)` caches the result of a calculation between renders, `useCallback(fn, deps)` caches a function itself (so its reference stays the same), and `React.memo(Component)` skips re-rendering a component when its props are unchanged; `useCallback` and `useMemo` are often used to give stable props to memoised children.**

```jsx tab do="click:#inc"
import { memo, useCallback, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

const List = memo(function List({ items, onPick }) {
  console.log("render List");
  return (
    <ul>
      {items.map((i) => (
        <li key={i} onClick={() => onPick(i)}>
          {i}
        </li>
      ))}
    </ul>
  );
});

function Shop() {
  const [count, setCount] = useState(0);
  const [query] = useState("p");
  // recomputed only when query changes
  const items = useMemo(() => {
    console.log("filtering");
    return ["pen", "pencil", "book"].filter((p) => p.startsWith(query));
  }, [query]);
  const onPick = useCallback((item) => console.log("picked", item), []); // same function every render
  return (
    <>
      <button id="inc" onClick={() => setCount(count + 1)}>
        {count}
      </button>
      <List items={items} onPick={onPick} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Shop />);
```

```text tab=Output
filtering
render List
```

After the click, `Shop` re-rendered but neither "filtering" nor "render List" appeared again.

| Tool | Caches | Use when |
| --- | --- | --- |
| `useMemo` | `useMemo` caches a computed value. | An expensive calculation, or an object/array passed to a memoised child or used as an effect dependency. |
| `useCallback` | `useCallback` caches a function reference. | A function is passed to a memoised child or used as an effect dependency. |
| `React.memo` | `React.memo` caches a component's rendered output. | A child renders often with the same props and is expensive. |

**`useCallback(fn, deps)` is the same as `useMemo(() => fn, deps)`.** `useMemo` alone does **not** stop a child from re-rendering — the child must also be wrapped in `memo`. Do not memoise everything: measure first (the React Compiler can add memoisation automatically).

## Interview Questions {#interview-questions}

#### What is the difference between useMemo, useCallback and React.memo?

**`useMemo(fn, deps)` caches the result of a calculation between renders, `useCallback(fn, deps)` caches a function itself (so its reference stays the same), and `React.memo(Component)` skips re-rendering a component when its props are unchanged; `useCallback` and `useMemo` are often used to give stable props to memoised children.**

Explained above: [useMemo vs useCallback vs React.memo](#usememo-vs-usecallback-vs-react-memo)

## References {#references}

- [useMemo](https://react.dev/reference/react/useMemo), [useCallback](https://react.dev/reference/react/useCallback) and [memo](https://react.dev/reference/react/memo) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
