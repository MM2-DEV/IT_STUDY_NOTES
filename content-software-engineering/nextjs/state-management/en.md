---
description: Next.js notes on State Management: Global State and Redux Toolkit.
updated: 2026-11-24
layout: concepts
---

### Global State and Redux Toolkit {#global-state-and-redux-toolkit}

**Keep server data on the server (fetched in Server Components, refreshed by revalidation), keep URL state in search parameters, and use client state only for interactive UI. For shared client state, create the store or state inside a Client Component provider — once per user, in the browser — and wrap it around `{children}` in a layout; never keep user state in a module-level variable on the server, because the server is shared by all requests.**

```tsx tab="CartProvider.tsx"
"use client";
import { createContext, use, useState } from "react";

type Cart = { count: number; add: () => void };
const CartContext = createContext<Cart | null>(null);

export function CartProvider({
  initialCount,
  children
}: {
  initialCount: number;
  children: React.ReactNode;
}) {
  const [count, setCount] = useState(initialCount);                    // state lives in the browser, per user
  return (
    <CartContext value={{ count, add: () => setCount((c) => c + 1) }}>
      {children}
    </CartContext>
  );
}

export function useCart() {
  const cart = use(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}
```

```tsx tab="cart/layout.tsx"
import { cookies } from "next/headers";
import { CartProvider } from "./CartProvider";
import { CartBadge } from "./CartBadge";

export default async function CartLayout({ children }: LayoutProps<"/cart">) {
  const initialCount = Number((await cookies()).get("cart-count")?.value ?? 0);   // read on the server
  return (
    <CartProvider initialCount={initialCount}>
      <header><CartBadge /></header>
      {children}
    </CartProvider>
  );
}
```

```text tab="Result"
curl -b cart-count=2 /cart → <span id="badge">Cart: 2</span>
loaded (no cookie): Cart: 0
after clicking Add to cart: Cart: 1
```

1. **The page stays a Server Component**; only `CartBadge` and `AddButton` (small Client Components) use the context.
2. **Redux Toolkit in the App Router** follows the same rules: create the store **per request** inside a `"use client"` `StoreProvider` (kept in a `useRef` so it is created once), pass initial server data as props, and do not read the store in Server Components. RTK Query suits client-side caching of API calls; data needed for the first render is better fetched in Server Components. (Concepts: [Redux Core](/software-engineering/react/redux-core).)
3. **Choosing:** URL state (filters) → search params; server data → Server Components and caching; form state → `useActionState`; small shared UI state → context; large, frequently changing client state → a store library.

## Interview Questions {#interview-questions}

#### How do you manage global state in the App Router? How does Redux Toolkit fit in?

**Keep server data on the server (fetched in Server Components, refreshed by revalidation), keep URL state in search parameters, and use client state only for interactive UI. For shared client state, create the store or state inside a Client Component provider — once per user, in the browser — and wrap it around `{children}` in a layout; never keep user state in a module-level variable on the server, because the server is shared by all requests.**

Explained above: [Global State and Redux Toolkit](#global-state-and-redux-toolkit)

## References {#references}

- [Server and Client Components: context providers](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Next.js documentation, accessed 2026-11-24
- [Redux Toolkit: Usage with Next.js](https://redux-toolkit.js.org/usage/nextjs) — Redux documentation (per-request store), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
