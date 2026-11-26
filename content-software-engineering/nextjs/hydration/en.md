---
description: Next.js notes on Hydration: Hydration and Hydration Mismatch.
updated: 2026-11-24
layout: concepts
---

### Hydration and Hydration Mismatch {#hydration-and-hydration-mismatch}

**Hydration is the step in which React, in the browser, attaches event handlers and state to the HTML the server already rendered, making it interactive; a hydration mismatch happens when a Client Component's first render in the browser produces different output from the server HTML, and React reports an error and re-renders that part on the client.**

1. **Common causes:** values that differ between server and browser — `Date.now()`, `Math.random()`, `toLocaleDateString()` (server and browser locales differ), `typeof window` checks, `localStorage` — and invalid HTML nesting such as `<div>` inside `<p>`.
2. **Fix 1:** render the same placeholder on both sides and set the browser-only value in `useEffect` (below).
3. **Fix 2:** load a browser-only component with `next/dynamic(…, { ssr: false })` inside a Client Component.
4. **Fix 3:** for a theme or a date that must be right before the first paint, an inline script updates the DOM before hydration; `suppressHydrationWarning` silences a single, expected text difference (one level deep only).
5. Server Components do **not** hydrate — only Client Components do.

```tsx
"use client";
import { useEffect, useState } from "react";

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);          // same value on server and client
  useEffect(() => {
    setTime(new Date().toLocaleTimeString());                      // runs only in the browser
  }, []);
  return <p>Local time: {time ?? "--:--"}</p>;
}
```

```text tab="Server HTML"
<p>Local time: <!-- -->--:--</p>
```

The server and the first browser render both show `--:--`, so hydration matches; the real time appears right after. A worked `hydrateRoot` example is on [Server-Side Rendering and Hydration](/software-engineering/react/server-side-rendering-and-hydration).

## Interview Questions {#interview-questions}

#### What is hydration? What causes a hydration mismatch and how do you fix it?

**Hydration is the step in which React, in the browser, attaches event handlers and state to the HTML the server already rendered, making it interactive; a hydration mismatch happens when a Client Component's first render in the browser produces different output from the server HTML, and React reports an error and re-renders that part on the client.**

Explained above: [Hydration and Hydration Mismatch](#hydration-and-hydration-mismatch)

## References {#references}

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Next.js documentation, accessed 2026-11-24
- [How to prevent flash before hydration](https://nextjs.org/docs/app/guides/preventing-flash-before-hydration) — Next.js documentation, accessed 2026-11-24
- [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot) — React documentation (hydration mismatches), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
