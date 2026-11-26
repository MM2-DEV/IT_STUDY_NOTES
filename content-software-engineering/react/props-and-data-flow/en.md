---
description: React notes on Props and Data Flow: Props and Their Immutability, Props vs State, Passing Data Between Components and Lifting State Up.
updated: 2026-11-24
layout: concepts
---

### Props and Their Immutability {#props-and-their-immutability}

**Props (properties) are the inputs a parent passes to a child component, like function arguments; they are read-only — a component must never change its own props — because React relies on data flowing one way, from parent to child.**

1. Props can be any value: strings, numbers, objects, arrays, functions and JSX.
2. A child that needs to change something calls a **function prop** given by the parent (the parent owns the data).
3. Destructure props with defaults: `function Badge({ text, color = "gray" })`.

```jsx tab
import { createRoot } from "react-dom/client";

function Badge({ text, color = "gray" }) {
  return <span style={{ color }}>{text}</span>;
}

// children: the JSX between the tags
function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

const root = document.getElementById("root");
createRoot(root).render(
  <Card title="Order #7">
    <Badge text="Paid" color="green" /> <Badge text="Express" />
  </Card>
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<section><h2>Order #7</h2><span style="color: green;">Paid</span> <span style="color: gray;">Express</span></section>
```

**The `children` prop** holds whatever is written between a component's opening and closing tags; it is how layout components (cards, modals, pages) wrap other content.

### Props vs State {#props-vs-state}

**Props are data passed into a component by its parent and are read-only for that component; state is data that a component owns and changes over time with its setter (`useState`), and changing it re-renders the component.**

| Basis | Props | State |
| --- | --- | --- |
| Owner | Props are owned and set by the parent component. | State is owned by the component itself. |
| Can be changed by the component | A component cannot change its props. | A component changes its state with the setter function. |
| Purpose | Props configure a component from outside. | State remembers data that changes, such as input text or an open menu. |
| Causes a re-render | New props from the parent re-render the child. | Calling the state setter re-renders the component. |

**Pitfall:** copying a prop into state (`useState(props.value)`) uses only the **first** value; later prop changes are ignored. Use the prop directly, or reset the child with a `key`.

### Passing Data Between Components and Lifting State Up {#passing-data-between-components-and-lifting-state-up}

**Parent to child with props; child to parent by calling a function prop that the parent passed down; between siblings by lifting the shared state up to their closest common parent, which passes the value and the updater to both. This is one-way (unidirectional) data flow.**

```jsx tab do="type:#search=pen"
import { useState } from "react";
import { createRoot } from "react-dom/client";

// child: reports changes up
function SearchBox({ value, onChange }) {
  return (
    <input
      id="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

// sibling: reads the shared state
function ResultCount({ query }) {
  const count = ["pen", "pencil", "book"].filter((p) =>
    p.includes(query)
  ).length;
  return <p>{count} results</p>;
}

// parent: owns the shared state
function ProductSearch() {
  const [query, setQuery] = useState("");
  console.log("query:", JSON.stringify(query));
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <ResultCount query={query} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<ProductSearch />);
```

```text tab=Output
query: ""
query: "p"
query: "pe"
query: "pen"
```

When many distant components need the same data, passing props through every level becomes **prop drilling**; Context or a state library solves it (see [Prop Drilling and the Context API](/software-engineering/react/prop-drilling-and-the-context-api)).

## Interview Questions {#interview-questions}

#### What are props? Can a component change its props?

**Props (properties) are the inputs a parent passes to a child component, like function arguments; they are read-only — a component must never change its own props — because React relies on data flowing one way, from parent to child.**

Explained above: [Props and Their Immutability](#props-and-their-immutability)

#### What is the difference between props and state?

**Props are data passed into a component by its parent and are read-only for that component; state is data that a component owns and changes over time with its setter (`useState`), and changing it re-renders the component.**

Explained above: [Props vs State](#props-vs-state)

#### How do you pass data between components? What is lifting state up?

**Parent to child with props; child to parent by calling a function prop that the parent passed down; between siblings by lifting the shared state up to their closest common parent, which passes the value and the updater to both. This is one-way (unidirectional) data flow.**

Explained above: [Passing Data Between Components and Lifting State Up](#passing-data-between-components-and-lifting-state-up)

## References {#references}

- [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component) and [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components) — React documentation, accessed 2026-11-23
- [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) — React documentation (resetting with a key), accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
