---
description: Next.js notes on Composition and Serialization Rules: Importing and Passing Data Across the Boundary.
updated: 2026-11-24
layout: concepts
---

### Importing and Passing Data Across the Boundary {#importing-and-passing-data-across-the-boundary}

**A Server Component can import and render a Client Component and pass it props; a Client Component cannot import a Server Component (the import would become client code), but it can receive server-rendered content through props such as `children` — the "slot" pattern used by `AddToCart` in [Server vs Client Components](/software-engineering/nextjs/server-components-and-client-components). Props passed from server to client must be serialisable.**

**Serialisable props** (they can cross the server-to-client boundary): strings, numbers, booleans, `null`, `undefined`, bigint, plain objects and arrays of these, `Date`, `Map`, `Set`, typed arrays, promises, JSX elements and **Server Functions**.

**Not serialisable:** ordinary functions (event handlers), class instances, and objects with methods. Passing an event handler from a Server Component fails:

```tsx tab="Code with errors"
// app/page.tsx — a Server Component
import { Clickable } from "./components/Clickable";   // a "use client" component

export default function Page() {
  return <Clickable onSelect={() => console.log("selected")} />;
}
```

```text tab="next build"
Error: Event handlers cannot be passed to Client Component props.
  {onSelect: function onSelect}
```

1. **Event handlers** belong inside the Client Component; a Server Component can pass a **Server Action** instead (a `"use server"` function), which is allowed.
2. **Pass only what the client needs:** a plain DTO (`{ id, name, price }`), never a whole database record with secret fields.
3. **Server Components cannot use Hooks**, and **Client Components cannot fetch on the server** — they fetch from the browser (or receive data as props or promises from a Server Component).

## Interview Questions {#interview-questions}

#### Can Server and Client Components import each other? How do you pass data between them?

**A Server Component can import and render a Client Component and pass it props; a Client Component cannot import a Server Component (the import would become client code), but it can receive server-rendered content through props such as `children` — the "slot" pattern used by `AddToCart` in [Server vs Client Components](/software-engineering/nextjs/server-components-and-client-components). Props passed from server to client must be serialisable.**

Explained above: [Importing and Passing Data Across the Boundary](#importing-and-passing-data-across-the-boundary)

## References {#references}

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Next.js documentation, accessed 2026-11-24
- [Server Components](https://react.dev/reference/rsc/server-components) and ['use server'](https://react.dev/reference/rsc/use-server) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
