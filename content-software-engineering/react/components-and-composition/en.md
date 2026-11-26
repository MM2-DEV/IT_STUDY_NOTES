---
description: React notes on Components and Composition: Composition over Inheritance.
updated: 2026-11-24
layout: concepts
---

### Composition over Inheritance {#composition-over-inheritance}

**Composition means building complex components by combining simpler ones and passing components (or JSX) to each other through props such as `children` or named slots; React recommends composition instead of class inheritance because any reuse need — specialisation, layout slots, shared behaviour — can be expressed with props, children and Hooks, which keeps components flexible and loosely coupled.**

```jsx tab
import { createRoot } from "react-dom/client";

// a generic container with slots
function Card({ title, actions, children }) {
  return (
    <section className="card">
      <header>
        {title}
        {actions}
      </header>
      <div>{children}</div>
    </section>
  );
}

// "specialisation" by composition
function DangerCard(props) {
  return <Card {...props} title={<strong>⚠ {props.title}</strong>} />;
}

const root = document.getElementById("root");
createRoot(root).render(
  <DangerCard title="Delete account" actions={<button>Delete</button>}>
    This cannot be undone.
  </DangerCard>
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<section class="card"><header><strong>⚠ Delete account</strong><button>Delete</button></header><div>This cannot be undone.</div></section>
```

**When to create a reusable component:** when the same UI appears in several places (the "rule of three"), when a part of a component has its own clear responsibility, or when it makes the parent easier to read. Do not over-abstract too early: a component with ten boolean props is usually several components.

## Interview Questions {#interview-questions}

#### What is component composition? Why does React prefer composition over inheritance?

**Composition means building complex components by combining simpler ones and passing components (or JSX) to each other through props such as `children` or named slots; React recommends composition instead of class inheritance because any reuse need — specialisation, layout slots, shared behaviour — can be expressed with props, children and Hooks, which keeps components flexible and loosely coupled.**

Explained above: [Composition over Inheritance](#composition-over-inheritance)

## References {#references}

- [Passing JSX as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children) — React documentation, accessed 2026-11-23
- [Composition vs Inheritance](https://legacy.reactjs.org/docs/composition-vs-inheritance.html) — React legacy documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
