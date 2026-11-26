---
description: React notes on Code Splitting, Lazy Loading and Bundle Size: Code Splitting, React.lazy and Suspense.
updated: 2026-11-24
layout: concepts
---

### Code Splitting, React.lazy and Suspense {#code-splitting-react-lazy-and-suspense}

**Code splitting divides the JavaScript bundle into smaller chunks that are loaded only when needed; `React.lazy(() => import("./Chart"))` turns a dynamic import into a component that loads its code on first render, and `<Suspense fallback={…}>` shows a fallback (such as a spinner) while that code — or other suspended data — is loading.**

```jsx tab do="click:#show,wait:400"
import { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";

const Chart = lazy(() =>
  new Promise((resolve) => setTimeout(resolve, 200)) // simulate downloading a chunk
    .then(() => ({
      default: function Chart() {
        return <p>Chart loaded</p>;
      },
    }))
);

function Dashboard() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button id="show" onClick={() => setShow(true)}>
        show chart
      </button>
      {show && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <Chart />
        </Suspense>
      )}
    </>
  );
}

const root = document.getElementById("root");
createRoot(root).render(<Dashboard />);
const log = () =>
  console.log(root.querySelector("p")?.textContent ?? "(no chart yet)");
log();
setTimeout(log, 1300);
setTimeout(log, 1800);
```

```text tab=Output
(no chart yet)
Loading chart...
Chart loaded
```

1. **`React.lazy` needs a default export**; for a named export, map it: `lazy(() => import("./charts").then((m) => ({ default: m.LineChart })))`.
2. **Route-based splitting** (each page its own chunk) gives the biggest win; frameworks such as Next.js do it automatically, and `next/dynamic` lazy-loads components.
3. **Good candidates:** charts, rich-text editors, maps, modals and admin-only pages.
4. **Bundle size:** analyse it (a bundle analyser), import only the functions you use from a library instead of the whole library, replace heavy libraries with smaller ones or native APIs, and keep code on the server where possible (Server Components).

## Interview Questions {#interview-questions}

#### What are code splitting, React.lazy and Suspense?

**Code splitting divides the JavaScript bundle into smaller chunks that are loaded only when needed; `React.lazy(() => import("./Chart"))` turns a dynamic import into a component that loads its code on first render, and `<Suspense fallback={…}>` shows a fallback (such as a spinner) while that code — or other suspended data — is loading.**

Explained above: [Code Splitting, React.lazy and Suspense](#code-splitting-react-lazy-and-suspense)

## References {#references}

- [lazy](https://react.dev/reference/react/lazy) and [Suspense](https://react.dev/reference/react/Suspense) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
