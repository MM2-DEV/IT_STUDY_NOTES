---
description: Next.js notes on Testing: Testing a Next.js Application.
updated: 2026-11-24
layout: concepts
---

### Testing a Next.js Application {#testing-a-next-js-application}

**Use several levels: unit tests for pure logic, type guards and Route Handlers (which are plain functions that take a `Request` and return a `Response`); component tests for Client Components; and end-to-end tests in a real browser against `next build` + `next start` for pages, Server Components, Server Actions and navigation — Next.js recommends end-to-end tests for `async` Server Components, which unit-test tools do not fully support yet.**

```ts tab="tests/app.test.ts"
// tests/app.test.ts — run with: node --test tests/*.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTotal } from "../lib/cart.ts";
import { isProduct } from "../lib/types.ts";
import { GET } from "../app/api/health/route.ts";

test("cartTotal adds items and applies a discount", () => {
  assert.equal(cartTotal([{ price: 450, qty: 2 }, { price: 120, qty: 1 }]), 1020);
  assert.equal(cartTotal([{ price: 450, qty: 2 }], 10), 810);
  assert.throws(() => cartTotal([], 120), RangeError);
});

test("isProduct rejects a wrong API shape", () => {
  assert.equal(isProduct({ id: 1, name: "Pen", price: 450 }), true);
  assert.equal(isProduct({ id: "1", name: "Pen" }), false);
  assert.equal(isProduct(null), false);
});

test("GET /api/health returns JSON", async () => {
  const res = await GET(new Request("http://localhost/api/health?name=Rahim"));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, name: "Rahim" });
});
```

```ts tab="Code under test"
// lib/cart.ts — pure business logic: easy to unit test
export type CartItem = { price: number; qty: number };

export function cartTotal(items: CartItem[], discountPercent = 0): number {
  if (discountPercent < 0 || discountPercent > 100)
    throw new RangeError("discount must be 0-100");
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return Math.round(subtotal * (100 - discountPercent)) / 100;
}

// app/api/health/route.ts
export async function GET(request: Request) {
  const name = new URL(request.url).searchParams.get("name") ?? "guest";
  return Response.json({ ok: true, name });
}
```

```text tab="npm test"
✔ cartTotal adds items and applies a discount (2.125294ms)
✔ isProduct rejects a wrong API shape (0.332124ms)
✔ GET /api/health returns JSON (48.327881ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 249.894309
```

1. **Node.js 24 runs `.ts` files directly** (it strips types); importing with `.ts` extensions needs `"allowImportingTsExtensions": true` in `tsconfig.json` so that `next build`'s type check accepts them, and `"type": "module"` in `package.json`.
2. **Tools Next.js documents:** Jest or Vitest with React Testing Library for unit and component tests, and Playwright or Cypress for end-to-end tests ([Test Types and Tools](/software-engineering/react/test-types-and-tools)).
3. **Keep logic testable:** move calculations, validation and authorisation out of components into plain functions, as `cartTotal` and `isProduct` are here.

## Interview Questions {#interview-questions}

#### How do you test a Next.js application?

**Use several levels: unit tests for pure logic, type guards and Route Handlers (which are plain functions that take a `Request` and return a `Response`); component tests for Client Components; and end-to-end tests in a real browser against `next build` + `next start` for pages, Server Components, Server Actions and navigation — Next.js recommends end-to-end tests for `async` Server Components, which unit-test tools do not fully support yet.**

Explained above: [Testing a Next.js Application](#testing-a-next-js-application)

## References {#references}

- [Testing](https://nextjs.org/docs/app/guides/testing) — Next.js documentation (test types, async Server Components), accessed 2026-11-24
- [Test runner](https://nodejs.org/api/test.html) and [Modules: TypeScript](https://nodejs.org/api/typescript.html) — Node.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
