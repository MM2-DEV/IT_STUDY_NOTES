---
description: React notes on Error Handling in Function Components.
updated: 2026-11-24
layout: concepts
---

### Error Handling in Function Components {#error-handling-in-function-components-2}

**Use `try...catch` (or `.catch()`) around event handlers and async calls and store the error in state to display it, validate data before rendering it, and wrap parts of the tree in a reusable error-boundary component to catch rendering errors; there is no Hook that replaces error boundaries.**

1. **Event handlers and effects:** `try...catch`, then `setError(e)` and render an error message.
2. **Rendering errors:** a shared `<ErrorBoundary fallback={…}>` around routes and widgets.
3. **Global safety net:** `window.addEventListener("error")` and `"unhandledrejection"` for logging.
4. **Frameworks:** Next.js `error.tsx` and `global-error.tsx` provide boundaries per route.

## Interview Questions {#interview-questions}

#### How do you handle errors in function components?

**Use `try...catch` (or `.catch()`) around event handlers and async calls and store the error in state to display it, validate data before rendering it, and wrap parts of the tree in a reusable error-boundary component to catch rendering errors; there is no Hook that replaces error boundaries.**

Explained above: [Error Handling in Function Components](#error-handling-in-function-components-2)

## References {#references}

- [Catching rendering errors with an error boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary) — React documentation, accessed 2026-11-24
- [Error Boundaries](https://legacy.reactjs.org/docs/error-boundaries.html) — React legacy documentation (what boundaries do not catch), accessed 2026-11-24
- [error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error) — Next.js documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
