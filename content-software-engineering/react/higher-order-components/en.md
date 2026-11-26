---
description: React notes on Higher-Order Components: Higher-Order Components (HOCs).
updated: 2026-11-24
layout: concepts
---

### Higher-Order Components (HOCs) {#higher-order-components-hocs}

**A higher-order component is a function that takes a component and returns a new, enhanced component — for example adding authentication checks, logging or injected data — reusing logic by wrapping; it was the main reuse pattern before Hooks and is still found in older code (`connect`, `withRouter`).**

```jsx tab
import { createRoot } from "react-dom/client";

// a HOC
function withPermission(Component, permission) {
  return function Guarded(props) {
    if (!props.user.permissions.includes(permission))
      return <p>Access denied</p>;
    return <Component {...props} />;
  };
}

function DeleteButton() {
  return <button>Delete</button>;
}

const GuardedDelete = withPermission(DeleteButton, "orders.delete");

const root = document.getElementById("root");
createRoot(root).render(
  <>
    <GuardedDelete user={{ permissions: ["orders.read"] }} />
    <GuardedDelete user={{ permissions: ["orders.read", "orders.delete"] }} />
  </>
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<p>Access denied</p><button>Delete</button>
```

| Basis | Higher-order component | Custom Hook |
| --- | --- | --- |
| How it reuses logic | A HOC wraps a component and injects props. | A custom Hook returns values that the component uses directly. |
| Component tree | HOCs add wrapper components ("wrapper hell"). | Custom Hooks add no extra components. |
| Prop collisions | Two HOCs can inject props with the same name. | Hook results are named by the caller, so they never collide. |
| Typical use today | HOCs are used for wrapping whole components, such as permission guards or error boundaries. | Custom Hooks are the standard way to share stateful logic. |

## Interview Questions {#interview-questions}

#### What is a higher-order component (HOC)?

**A higher-order component is a function that takes a component and returns a new, enhanced component — for example adding authentication checks, logging or injected data — reusing logic by wrapping; it was the main reuse pattern before Hooks and is still found in older code (`connect`, `withRouter`).**

Explained above: [Higher-Order Components (HOCs)](#higher-order-components-hocs)

## References {#references}

- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) — React documentation, accessed 2026-11-23
- [Higher-Order Components](https://legacy.reactjs.org/docs/higher-order-components.html) — React legacy documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
