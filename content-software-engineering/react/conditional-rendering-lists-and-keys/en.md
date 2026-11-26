---
description: React notes on Conditional Rendering, Lists and Keys: Ways to Render Conditionally, Keys and Why the Index Is a Bad Key.
updated: 2026-11-24
layout: concepts
---

### Ways to Render Conditionally {#ways-to-render-conditionally}

**Use an `if` statement before the `return` for whole alternatives, the ternary `cond ? a : b` inside JSX for either/or, `cond && element` to show something or nothing, and `return null` to render nothing at all.**

```jsx tab
import { createRoot } from "react-dom/client";

function Status({ loading, error, items }) {
  if (loading) return <p>Loading...</p>; // if before return
  if (error) return null; // render nothing
  return (
    <div>
      {items.length > 0 ? <p>{items.length} items</p> : <p>Empty</p>}
      {items.length > 5 && <p>Many items!</p>}
      {items.length && <p>count</p>}
    </div>
  );
}

const root = document.getElementById("root");
createRoot(root).render(<Status loading={false} error={null} items={[]} />);
setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<div><p>Empty</p>0</div>
```

**Pitfall:** `{items.length && …}` renders **`0`** when the list is empty, because `0` is falsy but still a renderable number. Write `{items.length > 0 && …}`.

### Keys and Why the Index Is a Bad Key {#keys-and-why-the-index-is-a-bad-key}

**A key is a special prop that gives each item in a list a stable identity, so that React can match items between renders and keep each item's state and DOM node; with the index as key, inserting, removing or reordering items makes React attach state to the wrong item. Use a stable unique ID from the data.**

```jsx tab do="type:#in-0=note,click:#add"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function List() {
  const [items, setItems] = useState([{ id: "b", name: "Bread" }]);
  // log the rows after each update
  useEffect(() => {
    const rows = [...document.querySelectorAll("label")].map(
      (l) => `${l.textContent.trim()}=[${l.querySelector("input").value}]`
    );
    if (items.length > 1) console.log("index keys:", rows.join(" "));
  }, [items]);
  return (
    <div>
      <button
        id="add"
        onClick={() => setItems([{ id: "a", name: "Apple" }, ...items])}
      >
        add
      </button>
      {items.map((item, i) => (
        // BUG: index as key
        <label key={i}>
          {item.name} <input id={`in-${i}`} />
        </label>
      ))}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<List />);
```

```text tab=Output
index keys: Apple=[note] Bread=[]
```

The user typed "note" next to **Bread**, then an item was added at the top. With index keys, React kept the input at position 0 — so the note now appears next to **Apple**. With `key={item.id}` the note would stay with Bread.

1. Keys must be **unique among siblings** (not globally) and **stable** between renders.
2. The index is safe only for static lists that are never reordered, filtered or added to.
3. Never use `Math.random()` as a key: it creates a new identity every render and remounts every item.
4. **Changing a component's `key` resets it:** `<ProfileForm key={userId} />` gives a fresh form (fresh state) for each user.

## Interview Questions {#interview-questions}

#### What are the ways to render conditionally?

**Use an `if` statement before the `return` for whole alternatives, the ternary `cond ? a : b` inside JSX for either/or, `cond && element` to show something or nothing, and `return null` to render nothing at all.**

Explained above: [Ways to Render Conditionally](#ways-to-render-conditionally)

#### What are keys? Why is the array index a bad key?

**A key is a special prop that gives each item in a list a stable identity, so that React can match items between renders and keep each item's state and DOM node; with the index as key, inserting, removing or reordering items makes React attach state to the wrong item. Use a stable unique ID from the data.**

Explained above: [Keys and Why the Index Is a Bad Key](#keys-and-why-the-index-is-a-bad-key)

## References {#references}

- [Conditional Rendering](https://react.dev/learn/conditional-rendering) and [Rendering Lists](https://react.dev/learn/rendering-lists) — React documentation (keys), accessed 2026-11-23
- [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) — React documentation (resetting with a key), accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
