---
description: Next.js notes on Server Components and Client Components: Server vs Client Components.
updated: 2026-11-24
layout: concepts
---

### Server vs Client Components {#server-vs-client-components}

**In the App Router every component is a Server Component by default: it runs only on the server, can be `async` and read data, files or secrets directly, and its code is never sent to the browser; a Client Component — a file marked with `"use client"` — is also pre-rendered to HTML on the server, but its code is sent to the browser so it can use state, effects, event handlers and browser APIs.**

| Basis | Server Component | Client Component |
| --- | --- | --- |
| Marked by | A Server Component needs no marker (the default). | A Client Component's file starts with `"use client"`. |
| Runs | A Server Component runs on the server (at request or build time). | A Client Component renders on the server for the first HTML and then runs in the browser. |
| JavaScript sent to the browser | None of a Server Component's code is sent to the browser. | A Client Component's code is in the browser bundle. |
| Data and secrets | A Server Component can `await` a database query and use secret keys. | A Client Component must fetch through an API and must not hold secrets. |
| Hooks and events | A Server Component cannot use `useState`, `useEffect` or `onClick`. | A Client Component can use state, effects, events and `window`. |
| Best for | Server Components suit data fetching, layout and static content. | Client Components suit interactive widgets: buttons, forms, charts, modals. |

**Why Server Components are the default:** less JavaScript in the browser (faster loading), data fetched close to the database (fewer round trips, no waterfalls through APIs), secrets stay on the server, and the result can be cached and streamed.

**SSR vs Server Components:** SSR is about **when** HTML is produced (on the server, per request) and applies to Client Components too — their code is still sent to the browser and hydrated. Server Components are about **where a component's code lives**: they never hydrate and send no JavaScript. Next.js uses both together.

```tsx
// app/products/7/page.tsx — a Server Component
import { AddToCart } from "../../components/AddToCart";   // a Server Component can import a Client Component

async function getProduct(id: number) {                     // runs on the server only
  return {
    id,
    name: "Fountain Pen",
    price: 450,
    supplierSecret: "do-not-send"
  };
}

function Reviews() {
  return <p>4.8 stars (rendered on the server)</p>;
}

export default async function ProductPage() {
  const product = await getProduct(7);
  return (
    <main>
      <h1>{product.name}</h1>
      <p>৳{product.price}</p>
      <AddToCart productId={product.id}>      {/* pass only serialisable props */}
        <Reviews />                           {/* a Server Component passed as children */}
      </AddToCart>
    </main>
  );
}
```

```tsx
// app/components/AddToCart.tsx — a Client Component
"use client";
import { useState } from "react";

export function AddToCart({
  productId,
  children
}: {
  productId: number;
  children?: React.ReactNode;
}) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Add product {productId} ({count})
      </button>
      {children}
    </div>
  );
}
```

What was checked after `next build` and `next start`:

```text tab="Checks"
HTML of /products/7 contains "Fountain Pen" and "4.8 stars": yes (rendered on the server)
HTML contains "do-not-send" (the secret field):                no
browser JavaScript chunks containing "Add product":            1 (the Client Component)
browser JavaScript chunks containing "getProduct":             0 (server code is never sent)
```

## Interview Questions {#interview-questions}

#### What is the difference between Server Components and Client Components?

**In the App Router every component is a Server Component by default: it runs only on the server, can be `async` and read data, files or secrets directly, and its code is never sent to the browser; a Client Component — a file marked with `"use client"` — is also pre-rendered to HTML on the server, but its code is sent to the browser so it can use state, effects, event handlers and browser APIs.**

Explained above: [Server vs Client Components](#server-vs-client-components)

## References {#references}

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Next.js documentation, accessed 2026-11-24
- ['use client'](https://react.dev/reference/rsc/use-client) — React documentation (serialisable props), accessed 2026-11-24
- [Server Components](https://react.dev/reference/rsc/server-components) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
