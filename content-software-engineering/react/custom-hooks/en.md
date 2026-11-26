---
description: React notes on Custom Hooks: Writing a Custom Hook.
updated: 2026-11-24
layout: concepts
---

### Writing a Custom Hook {#writing-a-custom-hook}

**A custom Hook is a function whose name starts with `use` and that calls other Hooks, used to extract stateful logic (fetching, debouncing, form handling, subscriptions) from components so that several components can reuse it; each component that calls it gets its own independent state.**

```jsx tab do="type:#q=react,wait:500"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

// a custom Hook
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => {
      setDebounced(value);
    }, delay);
    return () => clearTimeout(id); // reset the timer on each change
  }, [value, delay]);
  return debounced;
}

function Search() {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 300);
  useEffect(() => {
    if (debounced) console.log("search API for:", debounced);
  }, [debounced]);
  return (
    <input id="q" value={query} onChange={(e) => setQuery(e.target.value)} />
  );
}

createRoot(document.getElementById("root")).render(<Search />);
```

```text tab=Output
search API for: react
```

Typing "react" produced one search, 300 ms after the last key. A reusable **`useFetch`** follows the same pattern:

```jsx
function useFetch(url) {
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: true,
  });
  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true }));
    fetch(url, { signal: controller.signal })
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))
      )
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error) => {
        if (error.name !== "AbortError")
          setState({ data: null, error, loading: false });
      });
    return () => controller.abort(); // cancel when url changes or on unmount
  }, [url]);
  return state;
}
```

**Rules:** the name must start with `use` (so the lint rules can check it); custom Hooks share **logic**, not state; return only what callers need.

## Interview Questions {#interview-questions}

#### What is a custom Hook? How do you write one?

**A custom Hook is a function whose name starts with `use` and that calls other Hooks, used to extract stateful logic (fetching, debouncing, form handling, subscriptions) from components so that several components can reuse it; each component that calls it gets its own independent state.**

Explained above: [Writing a Custom Hook](#writing-a-custom-hook)

## References {#references}

- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
