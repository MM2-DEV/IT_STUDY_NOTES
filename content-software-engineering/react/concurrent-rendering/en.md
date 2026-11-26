---
description: React notes on Concurrent Rendering: Concurrent Rendering and React 18.
updated: 2026-11-24
layout: concepts
---

### Concurrent Rendering and React 18 {#concurrent-rendering-and-react-18}

**Concurrent rendering (React 18) lets React prepare several versions of the UI at once and interrupt a slow, non-urgent render to handle an urgent update first — such as typing — so the app stays responsive; you mark non-urgent updates with `startTransition` / `useTransition` or `useDeferredValue`, and React gives priority to everything else.**

```jsx tab do="click:#slow,wait:400"
import { useState, useTransition } from "react";
import { createRoot } from "react-dom/client";

function Tabs() {
  const [tab, setTab] = useState("home");
  const [isPending, startTransition] = useTransition();
  console.log("render tab:", tab, "| pending:", isPending);
  return (
    <button id="slow" onClick={() => startTransition(() => setTab("reports"))}>
      open reports
    </button>
  );
}

createRoot(document.getElementById("root")).render(<Tabs />);
```

```text tab=Output
render tab: home | pending: false
render tab: home | pending: true
render tab: reports | pending: false
```

React first rendered with `pending: true` (so a spinner can show while the old tab stays visible), then rendered the new tab in the background.

**React 18 key features:** concurrent rendering, **automatic batching** everywhere, `useTransition` and `useDeferredValue`, `useId`, `useSyncExternalStore`, **streaming server rendering** with Suspense, and the new root API `createRoot`.

## Interview Questions {#interview-questions}

#### What is concurrent rendering? What did React 18 introduce?

**Concurrent rendering (React 18) lets React prepare several versions of the UI at once and interrupt a slow, non-urgent render to handle an urgent update first — such as typing — so the app stays responsive; you mark non-urgent updates with `startTransition` / `useTransition` or `useDeferredValue`, and React gives priority to everything else.**

Explained above: [Concurrent Rendering and React 18](#concurrent-rendering-and-react-18)

## References {#references}

- [React 18](https://react.dev/blog/2022/03/29/react-v18) — React blog, accessed 2026-11-24
- [useTransition](https://react.dev/reference/react/useTransition) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
