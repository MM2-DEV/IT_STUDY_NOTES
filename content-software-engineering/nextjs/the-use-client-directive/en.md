---
description: Next.js notes on The use client Directive: The 'use client' Boundary.
updated: 2026-11-24
layout: concepts
---

### The "use client" Boundary {#the-use-client-boundary}

**`"use client"` at the top of a file marks a boundary between server and client code: that module, and every module it imports, become part of the client bundle; components rendered inside it from that file are Client Components. Put it as low in the tree as possible — on the small interactive pieces — and keep pages, layouts and data loading on the server.**

1. Use a Client Component when you need **state or effects** (`useState`, `useEffect`), **event handlers** (`onClick`, `onChange`), **browser APIs** (`window`, `localStorage`, `IntersectionObserver`), or a library that needs them.
2. Keep everything else on the server: fetching data, reading secrets, rendering static content.
3. `"use client"` is needed only at the **entry point** of a client subtree, not in every client file.
4. **`"use server"`** is a different directive: it marks **Server Functions (Server Actions)** — functions that run on the server and can be called from the client — not components.

Using a Hook in a Server Component is a build error:

```tsx tab="Code with errors"
// app/page.tsx — no "use client"
import { useState } from "react";

export default function Page() {
  const [open, setOpen] = useState(false);
  return <button onClick={() => setOpen(!open)}>Toggle</button>;
}
```

```text tab="next build"
Error: You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
```

## Interview Questions {#interview-questions}

#### What does "use client" do? How do you decide where to put it?

**`"use client"` at the top of a file marks a boundary between server and client code: that module, and every module it imports, become part of the client bundle; components rendered inside it from that file are Client Components. Put it as low in the tree as possible — on the small interactive pieces — and keep pages, layouts and data loading on the server.**

Explained above: [The "use client" Boundary](#the-use-client-boundary)

## References {#references}

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Next.js documentation, accessed 2026-11-24
- ['use client'](https://react.dev/reference/rsc/use-client) — React documentation (serialisable props), accessed 2026-11-24
- [Server Components](https://react.dev/reference/rsc/server-components) and ['use server'](https://react.dev/reference/rsc/use-server) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
