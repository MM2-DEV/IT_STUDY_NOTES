---
description: React notes on Prop Drilling and the Context API: Prop Drilling and Its Solutions, Reusable Context with a Provider and a Custom Hook, Context Limitations and Reducing Re-renders, Context API vs Redux.
updated: 2026-11-24
layout: concepts
---

### Prop Drilling and Its Solutions {#prop-drilling-and-its-solutions}

**Prop drilling is passing props through several intermediate components that do not use them, only to reach a deeply nested child; it is solved with Context (or a state library) so that the deep component reads the data directly — or, often more simply, with component composition (passing the ready component as `children`).**

1. **Composition first:** `<Layout sidebar={<UserMenu user={user} />} />` lets `Layout` place the menu without knowing about `user`.
2. **Context** when many components at different depths need the same data (user, theme, language).
3. **A store** (Redux Toolkit, Zustand) when the shared state changes often or has complex update logic.

### Reusable Context with a Provider and a Custom Hook {#reusable-context-with-a-provider-and-a-custom-hook}

**Create the context, write a provider component that owns the state and provides a memoised value, and export a custom Hook (`useAuth`) that reads the context and throws a clear error when it is used outside the provider.**

```jsx tab do="click:#login,click:#logout"
import { createContext, useContext, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // stable value: fewer re-renders
  const value = useMemo(
    () => ({
      user,
      login: (name) => setUser({ name, role: "admin" }),
      logout: () => setUser(null),
    }),
    [user]
  );
  return <AuthContext value={value}>{children}</AuthContext>;
}

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

function Header() {
  const { user, login, logout } = useAuth();
  console.log("header:", user ? `${user.name} (${user.role})` : "guest");
  return user ? (
    <button id="logout" onClick={logout}>
      log out
    </button>
  ) : (
    <button id="login" onClick={() => login("Nadia")}>
      log in
    </button>
  );
}

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <Header />
  </AuthProvider>
);
```

```text tab=Output
header: guest
header: Nadia (admin)
header: guest
```

### Context Limitations and Reducing Re-renders {#context-limitations-and-reducing-re-renders}

**Every component that reads a context re-renders whenever the context value changes — even if it uses only part of it — and Context has no built-in selectors, caching or dev tools; reduce re-renders by memoising the value, splitting state and actions (or unrelated data) into separate contexts, and keeping frequently changing data out of Context.**

```jsx tab do="click:#inc"
import { createContext, memo, useContext, useState } from "react";
import { createRoot } from "react-dom/client";

const CountContext = createContext(0);
const ThemeContext = createContext("light"); // a separate context for unrelated data

const CountLabel = memo(function CountLabel() {
  console.log("render CountLabel");
  return <p>{useContext(CountContext)}</p>;
});

const ThemeLabel = memo(function ThemeLabel() {
  console.log("render ThemeLabel");
  return <p>{useContext(ThemeContext)}</p>;
});

function App() {
  const [count, setCount] = useState(0);
  return (
    <ThemeContext value="dark">
      <CountContext value={count}>
        <button id="inc" onClick={() => setCount(count + 1)}>
          +
        </button>
        <CountLabel />
        <ThemeLabel />
      </CountContext>
    </ThemeContext>
  );
}

createRoot(document.getElementById("root")).render(<App />);
```

```text tab=Output
render CountLabel
render ThemeLabel
render CountLabel
```

After the click only `CountLabel` re-rendered: `ThemeLabel` reads a different context that did not change. If both values were in one context object, both components would re-render.

### Context API vs Redux {#context-api-vs-redux}

**Context is a built-in way to pass a value down the tree without props — it is not a state manager by itself; Redux (with Redux Toolkit) is a library for managing global state with a single store, actions, reducers, selectors that re-render only the components whose data changed, middleware and powerful DevTools.**

| Basis | Context API | Redux Toolkit |
| --- | --- | --- |
| What it is | Context is dependency injection for a value, built into React. | Redux is a predictable state container library. |
| Re-renders | With Context, every consumer re-renders when the value changes. | With Redux, `useSelector` re-renders only components whose selected data changed. |
| Tooling | Context has no special dev tools. | Redux has DevTools with time-travel debugging and action logs. |
| Async and caching | Context has no built-in async or caching support. | Redux has thunks, listeners and RTK Query for data fetching and caching. |
| Best for | Context is best for rarely changing data such as theme, locale and the current user. | Redux is best for large, frequently updated, shared state in big teams. |

## Interview Questions {#interview-questions}

#### What is prop drilling, and how do you solve it?

**Prop drilling is passing props through several intermediate components that do not use them, only to reach a deeply nested child; it is solved with Context (or a state library) so that the deep component reads the data directly — or, often more simply, with component composition (passing the ready component as `children`).**

Explained above: [Prop Drilling and Its Solutions](#prop-drilling-and-its-solutions)

#### How do you create a reusable Context with a provider and a custom Hook?

**Create the context, write a provider component that owns the state and provides a memoised value, and export a custom Hook (`useAuth`) that reads the context and throws a clear error when it is used outside the provider.**

Explained above: [Reusable Context with a Provider and a Custom Hook](#reusable-context-with-a-provider-and-a-custom-hook)

#### What are the limitations of Context, and how do you reduce re-renders?

**Every component that reads a context re-renders whenever the context value changes — even if it uses only part of it — and Context has no built-in selectors, caching or dev tools; reduce re-renders by memoising the value, splitting state and actions (or unrelated data) into separate contexts, and keeping frequently changing data out of Context.**

Explained above: [Context Limitations and Reducing Re-renders](#context-limitations-and-reducing-re-renders)

#### What is the difference between the Context API and Redux?

**Context is a built-in way to pass a value down the tree without props — it is not a state manager by itself; Redux (with Redux Toolkit) is a library for managing global state with a single store, actions, reducers, selectors that re-render only the components whose data changed, middleware and powerful DevTools.**

Explained above: [Context API vs Redux](#context-api-vs-redux)

## References {#references}

- [Managing State](https://react.dev/learn/managing-state) and [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context) — React documentation, accessed 2026-11-23
- [useContext: optimizing re-renders when passing objects and functions](https://react.dev/reference/react/useContext) — React documentation, accessed 2026-11-23
- [Redux Essentials: Redux Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-23
- [Zustand](https://zustand.docs.pmnd.rs/) — Zustand documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
