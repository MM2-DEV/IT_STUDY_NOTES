---
description: React notes on useContext: useContext and How Context Works.
updated: 2026-11-24
layout: concepts
---

### useContext and How Context Works {#usecontext-and-how-context-works}

**Context lets a parent provide a value to every component below it, at any depth, without passing props through each level; you create it with `createContext(default)`, provide a value with `<MyContext value={…}>` (React 19; `<MyContext.Provider>` before), and read it anywhere below with `useContext(MyContext)`.**

```jsx tab do="click:#toggle"
import { createContext, useContext, useState } from "react";
import { createRoot } from "react-dom/client";

const ThemeContext = createContext("light"); // default when there is no provider

// passes nothing down
function Toolbar() {
  return <ThemedButton />;
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  console.log("button theme:", theme);
  return <button className={theme}>theme</button>;
}

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <>
      <ThemeContext value={theme}>
        <Toolbar />
      </ThemeContext>
      <ThemedButton />
      <button id="toggle" onClick={() => setTheme("light-blue")}>
        toggle
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
```

```text tab=Output
button theme: dark
button theme: light
button theme: light-blue
button theme: light
```

1. **Uses:** theme, signed-in user, language, permissions — data needed by many components.
2. A component outside any provider gets the **default** value ("light" above).
3. **Pitfall:** every consumer re-renders when the provided value changes; passing a new object each render (`value={{ user, setUser }}`) re-renders all consumers on every parent render. Memoise the value with `useMemo`, or split it into several contexts.
4. Context is not a full state-management library: for frequently changing global state, see [Flux, MobX, Zustand and Other Alternatives](/software-engineering/react/flux-mobx-zustand-and-other-alternatives).

## Interview Questions {#interview-questions}

#### What is useContext, and how does Context work?

**Context lets a parent provide a value to every component below it, at any depth, without passing props through each level; you create it with `createContext(default)`, provide a value with `<MyContext value={…}>` (React 19; `<MyContext.Provider>` before), and read it anywhere below with `useContext(MyContext)`.**

Explained above: [useContext and How Context Works](#usecontext-and-how-context-works)

## References {#references}

- [useContext](https://react.dev/reference/react/useContext) — React documentation, accessed 2026-11-23
- [useMemo](https://react.dev/reference/react/useMemo) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
