---
description: React notes on Error Boundaries: Error Boundaries, What Error Boundaries Do Not Catch.
updated: 2026-11-24
layout: concepts
---

### Error Boundaries {#error-boundaries-2}

**An error boundary is a class component that catches JavaScript errors thrown while rendering its child components (and in their lifecycle methods), shows a fallback UI instead of a blank screen, and can log the error; it uses `static getDerivedStateFromError` to switch to the fallback and `componentDidCatch` to report the error.**

```jsx tab do="click:#boom"
import { Component, useState } from "react";
import { createRoot } from "react-dom/client";

class ErrorBoundary extends Component {
  state = { error: null };
  // show the fallback
  static getDerivedStateFromError(error) {
    return { error };
  }
  // send to monitoring
  componentDidCatch(error, info) {
    console.log("logged:", error.message);
  }
  render() {
    if (this.state.error)
      return (
        <p>
          Something went wrong. <button onClick={() => this.setState({ error: null })}>Retry</button>
        </p>
      );
    return this.props.children;
  }
}

function Widget() {
  const [crash, setCrash] = useState(false);
  if (crash) throw new Error("Widget failed to render");
  return (
    <button id="boom" onClick={() => setCrash(true)}>
      break widget
    </button>
  );
}

const root = document.getElementById("root");
// React 19: replace React's own console log
createRoot(root, { onCaughtError: () => {} }).render(
  <>
    <h1>Dashboard</h1>
    <ErrorBoundary>
      <Widget />
    </ErrorBoundary>
  </>
);

setTimeout(() => {
  console.log("page:", root.textContent);
}, 1500);
```

```text tab=Output
logged: Widget failed to render
page: DashboardSomething went wrong. Retry
```

The widget crashed, but the rest of the page ("Dashboard") kept working and the boundary showed its fallback.

1. **Without any boundary**, an error during rendering unmounts the **whole** React tree (React 16+), leaving a blank page.
2. **Placement:** wrap the app (a last-resort page), each route, and independent widgets, so that one failing part does not take down everything.
3. **React 19 root options** `onCaughtError` and `onUncaughtError` (passed to `createRoot`) let you report errors centrally; the example uses `onCaughtError` to replace React's default console message.
4. **Function components** cannot be error boundaries; write one small class (or use a ready-made component) and reuse it. In Next.js, an `error.tsx` file creates a boundary for a route segment.

### What Do Error Boundaries Not Catch? {#what-error-boundaries-do-not-catch}

**Error boundaries catch only errors thrown during rendering, in lifecycle methods and in constructors of their children; they do not catch errors in event handlers, asynchronous code (timers, promises, `fetch`), server-side rendering, or errors in the boundary itself — those must be handled with `try...catch` and state.**

```jsx tab do="click:#save,wait:200"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function SaveButton() {
  const [error, setError] = useState(null);
  async function save() {
    try {
      await Promise.reject(new Error("API returned 500")); // async error: not caught by boundaries
    } catch (e) {
      setError(e.message); // show it with state
      console.log("handled in the event handler:", e.message);
    }
  }
  return (
    <>
      {error && <p role="alert">{error}</p>}
      <button id="save" onClick={save}>
        save
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<SaveButton />);
```

```text tab=Output
handled in the event handler: API returned 500
```

| Basis | Error boundary | `try...catch` |
| --- | --- | --- |
| Catches | An error boundary catches errors thrown while rendering child components. | `try...catch` catches errors in the imperative code inside its block. |
| Works for event handlers and async code | An error boundary does not catch errors in event handlers or async code. | `try...catch` (or `.catch()`) handles errors in event handlers and async code. |
| Result | An error boundary replaces the broken subtree with a fallback UI. | `try...catch` lets you decide what to do, such as setting error state. |
| Written as | An error boundary is a class component. | `try...catch` is a JavaScript statement. |

**API errors:** keep an explicit error state for each request (loading/success/error), show a message with a retry option, and report unexpected errors to a monitoring service; to send an async error to the nearest boundary, set it in state and throw it during the next render.

## Interview Questions {#interview-questions}

#### What is an error boundary?

**An error boundary is a class component that catches JavaScript errors thrown while rendering its child components (and in their lifecycle methods), shows a fallback UI instead of a blank screen, and can log the error; it uses `static getDerivedStateFromError` to switch to the fallback and `componentDidCatch` to report the error.**

Explained above: [Error Boundaries](#error-boundaries-2)

#### What do error boundaries not catch? How do you handle those errors?

**Error boundaries catch only errors thrown during rendering, in lifecycle methods and in constructors of their children; they do not catch errors in event handlers, asynchronous code (timers, promises, `fetch`), server-side rendering, or errors in the boundary itself — those must be handled with `try...catch` and state.**

Explained above: [What Do Error Boundaries Not Catch?](#what-error-boundaries-do-not-catch)

## References {#references}

- [Catching rendering errors with an error boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary) — React documentation, accessed 2026-11-24
- [Error Boundaries](https://legacy.reactjs.org/docs/error-boundaries.html) — React legacy documentation (what boundaries do not catch), accessed 2026-11-24
- [error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error) — Next.js documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
