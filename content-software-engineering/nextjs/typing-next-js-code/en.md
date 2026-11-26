---
description: Next.js notes on Typing Next.js Code: Typing Route Params and API Responses.
updated: 2026-11-24
layout: concepts
---

### Typing Route Params and API Responses {#typing-route-params-and-api-responses}

**Type page props with the generated `PageProps<"/route">` helper (where `params` and `searchParams` are promises), Route Handler context with `RouteContext<"/route">`, and layouts with `LayoutProps`; treat API JSON as `unknown`, check its shape with a type guard, and return `T | null` for "not found" so TypeScript forces the caller to handle the missing case.**

```ts tab="lib/types.ts"
// lib/types.ts — shared by pages, Route Handlers and Client Components
export type Product = { id: number; name: string; price: number };

export function isProduct(value: unknown): value is Product {      // runtime check for unknown JSON
  const v = value as Partial<Product> | null;
  return typeof v?.id === "number" &&
    typeof v.name === "string" &&
    typeof v.price === "number";
}
```

```tsx tab="app/typed/[id]/page.tsx"
import { notFound } from "next/navigation";
import { isProduct, type Product } from "../../../lib/types";

async function getProduct(id: string): Promise<Product | null> {      // null = not found
  const res = await fetch(`http://localhost:3412/products/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data: unknown = await res.json();                             // do not trust the shape
  if (!isProduct(data)) throw new Error("Unexpected API response");
  return data;
}

export default async function Page({ params }: PageProps<"/typed/[id]">) {
  const { id } = await params;                                         // params: Promise<{ id: string }>
  const product = await getProduct(id);
  if (!product) notFound();                                            // narrows Product | null to Product
  return <h1>{product.name}: ৳{product.price}</h1>;
}
```

```text tab="Responses"
/typed/7 → 200 <h1>Fountain Pen: ৳450</h1>
/typed/8 → 500            (the API returned {"id":8,"title":"Broken shape"}; server log: Error: Unexpected API response)
/typed/9 → 404            (the API returned 404 → notFound())
```

1. **`notFound()` returns `never`**, so after `if (!product) notFound();` TypeScript knows `product` is a `Product`.
2. **Forms and Server Actions:** type the action as `(prev: State, formData: FormData) => Promise<State>` and convert `formData.get()` values (which are `FormDataEntryValue | null`) explicitly — see the `FormState` example on [Server Actions](/software-engineering/nextjs/server-actions).
3. **Sharing types between frontend and backend:** keep request and response types in one module (`lib/types.ts`) used by Route Handlers, Server Actions and components; for an external backend, generate the types from its OpenAPI schema. More patterns: [Typing a Next.js App](/software-engineering/typescript/typing-a-next-js-app).

## Interview Questions {#interview-questions}

#### How do you type route params and API responses, including nullable data?

**Type page props with the generated `PageProps<"/route">` helper (where `params` and `searchParams` are promises), Route Handler context with `RouteContext<"/route">`, and layouts with `LayoutProps`; treat API JSON as `unknown`, check its shape with a type guard, and return `T | null` for "not found" so TypeScript forces the caller to handle the missing case.**

Explained above: [Typing Route Params and API Responses](#typing-route-params-and-api-responses)

## References {#references}

- [TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript) — Next.js documentation (`next-env.d.ts`, `PageProps`, `LayoutProps`, `RouteContext`, typed routes), accessed 2026-11-24
- [notFound](https://nextjs.org/docs/app/api-reference/functions/not-found) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
