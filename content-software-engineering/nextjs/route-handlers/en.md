---
description: Next.js notes on Route Handlers: Route Handlers: GET and POST Endpoints.
updated: 2026-11-24
layout: concepts
---

### Route Handlers: GET and POST Endpoints {#route-handlers-get-and-post-endpoints}

**A Route Handler is a `route.ts` file inside `app/` that exports functions named after HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`); each receives the Web `Request` (or Next.js's `NextRequest`) and returns a `Response`, so you can build a REST API, webhooks or file downloads inside the Next.js app.**

```ts tab="route.ts"
// app/api/products/route.ts — GET /api/products?q=pen and POST /api/products
import { NextRequest, NextResponse } from "next/server";
import { products } from "./data";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.toLowerCase() ?? "";
  return NextResponse.json(
    products.filter((p) => p.name.toLowerCase().includes(q))
  );
}
// POST: see the Validation, Errors and Cookies topic
```

```ts tab="[id]/route.ts"
// app/api/products/[id]/route.ts — GET /api/products/1
import { products } from "../data";

export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/products/[id]">
) {
  const { id } = await ctx.params;                        // params is a promise
  const product = products.find((p) => p.id === Number(id));
  if (!product)
    return Response.json({ error: "Product not found" }, { status: 404 });
  return Response.json(product);
}
```

```text tab="curl"
$ GET /api/products?q=pen
[{"id":1,"name":"Fountain Pen","price":450}]
$ GET /api/products/2
{"id":2,"name":"Notebook","price":120}
$ GET /api/products/9
{"error":"Product not found"} (404)
$ DELETE /api/products
(405)
```

1. **`NextRequest` / `NextResponse`** extend the Web `Request` / `Response` with helpers: `request.nextUrl.searchParams`, `request.cookies`, `NextResponse.json()`, `NextResponse.redirect()`, `response.cookies.set()`.
2. A method that is not exported returns **405 Method Not Allowed** (the `DELETE` above).
3. `route.ts` and `page.tsx` cannot be in the **same folder**; Route Handlers are usually placed under `app/api/`.
4. **Route Handlers vs API Routes:** API Routes are the **Pages Router** version (`pages/api/x.ts`, one `handler(req, res)` with Node-style objects); Route Handlers are the App Router version, one function per method using Web standard `Request`/`Response`.
5. `GET` handlers are **not cached** by default (since Next.js 15).

## Interview Questions {#interview-questions}

#### What are Route Handlers? How do you create GET and POST endpoints?

**A Route Handler is a `route.ts` file inside `app/` that exports functions named after HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`); each receives the Web `Request` (or Next.js's `NextRequest`) and returns a `Response`, so you can build a REST API, webhooks or file downloads inside the Next.js app.**

Explained above: [Route Handlers: GET and POST Endpoints](#route-handlers-get-and-post-endpoints)

## References {#references}

- [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) and [route.js](https://nextjs.org/docs/app/api-reference/file-conventions/route) — Next.js documentation, accessed 2026-11-24
- [NextRequest](https://nextjs.org/docs/app/api-reference/functions/next-request), [NextResponse](https://nextjs.org/docs/app/api-reference/functions/next-response) and [cookies](https://nextjs.org/docs/app/api-reference/functions/cookies) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
