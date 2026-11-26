---
description: TypeScript notes on Typing a Next.js App: Why TypeScript in Next.js, Typing Dynamic Route Params and Page Props, Typing Server Component Props and Route Handlers, Typing Form Submissions and Server Actions.
updated: 2026-11-24
layout: concepts
---

### Why Use TypeScript in Next.js? {#why-typescript-in-next-js}

**TypeScript in Next.js catches errors across the whole stack before they reach users — wrong props, misspelt route parameters, wrong API response shapes and mistakes at the boundary between Server and Client Components — and Next.js supports it with zero configuration, generated route types and type-safe helpers such as `PageProps` and `RouteContext`.**

1. **Zero setup:** creating a `.ts`/`.tsx` file makes Next.js generate a `tsconfig.json` and `next-env.d.ts`.
2. **Typed routes:** `next dev`, `next build` and `next typegen` generate types for every route, so `PageProps<"/products/[id]">` knows the exact parameter names (and the `typedRoutes` option can type-check `<Link href>` too).
3. **Server/client boundary:** props passed from a Server Component to a Client Component must be serialisable; typed props make mistakes visible.

### Typing Dynamic Route Params and Page Props {#typing-dynamic-route-params-and-page-props}

**In the App Router, a page receives `params` and `searchParams` as promises (since Next.js 15), so type them as `Promise<…>` and `await` them; the simplest way is the globally available helper `PageProps<"/route/[param]">`, which Next.js generates from your folder structure, so the parameter names are checked automatically.**

```tsx
// app/products/[id]/page.tsx  — a Server Component
import { notFound } from "next/navigation";

type Product = {
  id: string;
  name: string;
  price: number;
};

async function getProduct(id: string): Promise<Product | null> {
  if (id !== "1") return null;
  return {
    id,
    name: "Pen",
    price: 20,
  };
}

export default async function ProductPage(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;                 // params is a Promise in Next.js 15+
  const { tab } = await props.searchParams;          // string | string[] | undefined
  const product = await getProduct(id);
  if (!product) notFound();                          // narrows product to Product
  return (
    <h1>
      {product.name} - {String(tab ?? "details")}
    </h1>
  );
}
```

Forgetting `await` is caught by the compiler:

```tsx tab="Code with errors"
export default async function Page(props: PageProps<"/products/[id]">) {
  const id = props.params.id;          // forgot await
  return <p>{id}</p>;
}
```

```text tab="tsc output"
page.tsx(2,27): error TS2339: Property 'id' does not exist on type 'Promise<{ id: string; }>'.
```

1. **Route parameters are always strings** (or string arrays for catch-all segments): convert them (`Number(id)`) and validate them.
2. `searchParams` values can be a string, an array of strings (`?tag=a&tag=b`) or `undefined`, so handle all three.
3. `notFound()` returns `never`, so TypeScript knows `product` is not `null` after it.

### Typing Server Component Props and Route Handlers {#typing-server-component-props-and-route-handlers}

**A Server Component is an async function component, so its props are typed like any React props (and it can return a promise of JSX); a route handler's request is typed as `NextRequest`, its context with `RouteContext<"/path/[param]">`, and its JSON response body with your own DTO type.**

```ts
// app/api/products/[id]/route.ts
import { NextResponse, type NextRequest } from "next/server";

type ProductDto = { id: string; name: string };

export async function GET(_request: NextRequest, ctx: RouteContext<"/api/products/[id]">) {
  const { id } = await ctx.params;
  const body: ProductDto = { id, name: "Pen" };
  return NextResponse.json(body);
}
```

```tsx
// a Server Component with typed props, passing serialisable data to a Client Component
type OrderListProps = { customerId: string; limit?: number };

export async function OrderList({ customerId, limit = 10 }: OrderListProps) {
  const orders = await getOrders(customerId, limit);   // runs on the server
  return <OrderTable orders={orders} />;                // props must be serialisable
}
```

**Rule for Server → Client props:** only serialisable values can cross the boundary — strings, numbers, booleans, `null`, plain objects and arrays, `Date`, `Map`, `Set` and promises — but **not** functions (except Server Actions) or class instances. Keep a separate, plain DTO type for data passed to Client Components.

### Typing Form Submissions and Server Actions {#typing-form-submissions-and-server-actions}

**A Server Action used as a form `action` receives a `FormData` object, whose `get()` returns `FormDataEntryValue | null` (a string or a file), so every value must be checked and converted on the server before use; with `useActionState`, type the action's state and make the action return a `Promise<State>`.**

```ts
// app/contact/actions.ts
"use server";

export type ActionState = { ok: boolean; errors?: Partial<Record<"name" | "email", string>> };

export async function sendMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const name = formData.get("name");                    // FormDataEntryValue | null
  const email = formData.get("email");
  const errors: ActionState["errors"] = {};
  if (typeof name !== "string" || name.trim().length < 2) {
    errors.name = "Name is too short";
  }
  if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "Enter a valid email";
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  // name and email are now narrowed to string: save the message here
  return { ok: true };
}
```

```tsx
// app/contact/contact-form.tsx
"use client";
import { useActionState } from "react";
import { sendMessage, type ActionState } from "./actions";

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(sendMessage, {
    ok: false,
  });
  return (
    <form action={formAction}>
      <input name="name" />
      <input name="email" type="email" />
      {state.errors?.email && <p>{state.errors.email}</p>}
      <button disabled={pending}>Send</button>
    </form>
  );
}
```

1. **Never trust `FormData`:** a Server Action is a public endpoint that anyone can call, so validate every field on the server (and check authorisation).
2. The `typeof name !== "string"` checks also **narrow** the types, so after them TypeScript knows both values are strings.

## Interview Questions {#interview-questions}

#### Why use TypeScript in Next.js?

**TypeScript in Next.js catches errors across the whole stack before they reach users — wrong props, misspelt route parameters, wrong API response shapes and mistakes at the boundary between Server and Client Components — and Next.js supports it with zero configuration, generated route types and type-safe helpers such as `PageProps` and `RouteContext`.**

Explained above: [Why Use TypeScript in Next.js?](#why-typescript-in-next-js)

#### How do you type dynamic route parameters and page props?

**In the App Router, a page receives `params` and `searchParams` as promises (since Next.js 15), so type them as `Promise<…>` and `await` them; the simplest way is the globally available helper `PageProps<"/route/[param]">`, which Next.js generates from your folder structure, so the parameter names are checked automatically.**

Explained above: [Typing Dynamic Route Params and Page Props](#typing-dynamic-route-params-and-page-props)

#### How do you type Server Component props and route handlers?

**A Server Component is an async function component, so its props are typed like any React props (and it can return a promise of JSX); a route handler's request is typed as `NextRequest`, its context with `RouteContext<"/path/[param]">`, and its JSON response body with your own DTO type.**

Explained above: [Typing Server Component Props and Route Handlers](#typing-server-component-props-and-route-handlers)

#### How do you type form submissions and Server Actions?

**A Server Action used as a form `action` receives a `FormData` object, whose `get()` returns `FormDataEntryValue | null` (a string or a file), so every value must be checked and converted on the server before use; with `useActionState`, type the action's state and make the action return a `Promise<State>`.**

Explained above: [Typing Form Submissions and Server Actions](#typing-form-submissions-and-server-actions)

## References {#references}

- [What is a tsconfig.json](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) and [TSConfig Reference](https://www.typescriptlang.org/tsconfig/) — TypeScript (target, module, strict, skipLibCheck, paths, sourceMap, declaration), accessed 2026-11-23
- [JSX](https://www.typescriptlang.org/docs/handbook/jsx.html) — TypeScript Handbook (`.tsx` files and the `as` operator), accessed 2026-11-23
- [TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript) — Next.js documentation (route-aware type helpers, typed routes), accessed 2026-11-23
- [page.js: Page Props Helper](https://nextjs.org/docs/app/api-reference/file-conventions/page) — Next.js documentation (`params` and `searchParams` are promises since v15), accessed 2026-11-23
- [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) and [Mutating Data (Server Actions)](https://nextjs.org/docs/app/getting-started/mutating-data) — Next.js documentation, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
