---
description: React notes on Other Design Patterns: Compound Components, Container/Presentational Components and the Provider Pattern.
updated: 2026-11-24
layout: concepts
---

### Compound Components {#compound-components}

**Compound components are a set of components that work together and share implicit state through Context — such as `<Tabs>`, `<Tabs.List>`, `<Tabs.Tab>` and `<Tabs.Panel>` — giving the user a flexible, declarative API (like `<select>` and `<option>`) without passing state through props.**

```jsx tab do="click:#tab-orders"
import { createContext, useContext, useState } from "react";
import { createRoot } from "react-dom/client";

const TabsContext = createContext(null);

function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);
  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>;
}

Tabs.Tab = function Tab({ value, children }) {
  const { setActive } = useContext(TabsContext);
  return (
    <button id={`tab-${value}`} onClick={() => setActive(value)}>
      {children}
    </button>
  );
};

Tabs.Panel = function Panel({ value, children }) {
  const { active } = useContext(TabsContext);
  if (active !== value) return null;
  console.log("showing panel:", value);
  return <div>{children}</div>;
};

function Page() {
  return (
    <Tabs defaultValue="profile">
      <Tabs.Tab value="profile">Profile</Tabs.Tab>
      <Tabs.Tab value="orders">Orders</Tabs.Tab>
      <Tabs.Panel value="profile">Profile details</Tabs.Panel>
      <Tabs.Panel value="orders">Order history</Tabs.Panel>
    </Tabs>
  );
}

createRoot(document.getElementById("root")).render(<Page />);
```

```text tab=Output
showing panel: profile
showing panel: orders
```

Component libraries such as Radix UI, Base UI and Headless UI use this pattern.

### Container/Presentational Components and the Provider Pattern {#container-presentational-components-and-the-provider-pattern}

**The container/presentational pattern separates components that get data and handle logic (containers) from components that only receive props and render UI (presentational), which makes the UI easy to reuse and test; the provider pattern makes data available to a whole subtree through a Context provider (theme, auth, a Redux store). Today, custom Hooks often replace the container role.**

1. **Presentational:** `UserCard({ user, onEdit })` — no fetching, easy to show in Storybook.
2. **Container (or a Hook):** `useUser(id)` fetches and returns data that is passed to the presentational component.
3. **Provider:** `<QueryClientProvider>`, `<Provider store={store}>`, `<ThemeProvider>` wrap the app once.
4. **Controlled component pattern:** a component that accepts `value` and `onChange` so that its parent owns the state (like a controlled input).

## Interview Questions {#interview-questions}

#### What are compound components?

**Compound components are a set of components that work together and share implicit state through Context — such as `<Tabs>`, `<Tabs.List>`, `<Tabs.Tab>` and `<Tabs.Panel>` — giving the user a flexible, declarative API (like `<select>` and `<option>`) without passing state through props.**

Explained above: [Compound Components](#compound-components)

#### What are container/presentational components and the provider pattern?

**The container/presentational pattern separates components that get data and handle logic (containers) from components that only receive props and render UI (presentational), which makes the UI easy to reuse and test; the provider pattern makes data available to a whole subtree through a Context provider (theme, auth, a Redux store). Today, custom Hooks often replace the container role.**

Explained above: [Container/Presentational Components and the Provider Pattern](#container-presentational-components-and-the-provider-pattern)

## References {#references}

- [Passing JSX as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children) — React documentation, accessed 2026-11-23
- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
