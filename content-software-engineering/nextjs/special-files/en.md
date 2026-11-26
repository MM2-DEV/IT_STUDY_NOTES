---
description: Next.js notes on Special Files: page, layout, template, loading, error and not-found.
updated: 2026-11-24
layout: concepts
---

### page, layout, template, loading, error and not-found {#page-layout-template-loading-error-and-not-found}

**`page.tsx` is the UI of a route; `layout.tsx` wraps a segment and its children and stays mounted (keeping its state) when navigating between them; `template.tsx` is like a layout but remounts on every navigation; `loading.tsx` shows an instant loading UI with Suspense; `error.tsx` is an error boundary for the segment; and `not-found.tsx` is shown when `notFound()` is called or no route matches.**

| File | Purpose |
| --- | --- |
| `page.tsx` | `page` renders the unique UI of a route and makes the route public. |
| `layout.tsx` | `layout` renders shared UI (navigation, sidebars) around child pages and is not re-rendered on navigation; the root layout must contain `<html>` and `<body>`. |
| `template.tsx` | `template` wraps children like a layout but gets a new instance on each navigation, so state resets and effects re-run. |
| `loading.tsx` | `loading` is wrapped in `<Suspense>` automatically, so it shows while the page's data loads. |
| `error.tsx` | `error` catches errors in the segment and shows a fallback with a `reset` / retry option; it must be a Client Component. |
| `global-error.tsx` | `global-error` catches errors in the root layout and must render its own `<html>` and `<body>`. |
| `not-found.tsx` | `not-found` is rendered for `notFound()` calls and unmatched URLs (a 404). |

**Why must `error.tsx` be a Client Component (`"use client"`)?** Error boundaries are a client-side React feature that needs state, and the file receives an interactive `reset` function to try rendering again. An `error.tsx` does not catch errors from the `layout` in the **same** segment; those go to the parent's error boundary (or `global-error.tsx`).

```tsx
// app/dashboard/error.tsx
"use client";
export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert">
      <p>Something went wrong.</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

## Interview Questions {#interview-questions}

#### What are page, layout, template, loading, error and not-found files?

**`page.tsx` is the UI of a route; `layout.tsx` wraps a segment and its children and stays mounted (keeping its state) when navigating between them; `template.tsx` is like a layout but remounts on every navigation; `loading.tsx` shows an instant loading UI with Suspense; `error.tsx` is an error boundary for the segment; and `not-found.tsx` is shown when `notFound()` is called or no route matches.**

Explained above: [page, layout, template, loading, error and not-found](#page-layout-template-loading-error-and-not-found)

## References {#references}

- [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) — Next.js documentation, accessed 2026-11-24
- [template.js](https://nextjs.org/docs/app/api-reference/file-conventions/template), [loading.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading), [error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error) and [not-found.js](https://nextjs.org/docs/app/api-reference/file-conventions/not-found) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
