---
description: Next.js notes on Pages Router Features: Routing, API Routes and SEO in the Pages Router.
updated: 2026-11-24
layout: concepts
---

### Routing, API Routes and SEO in the Pages Router {#routing-api-routes-and-seo-in-the-pages-router}

**Every file in `pages/` is a route (`pages/about.tsx` → `/about`, `pages/posts/[id].tsx` → `/posts/:id`); files in `pages/api/` are API Routes with a single Node-style `handler(req, res)`; `next/head` adds `<title>` and meta tags per page; and `next/router`'s `useRouter` gives the path, query and navigation methods.**

```ts tab="pages/api/hello.ts"
// pages/api/hello.ts — an API Route: one handler for all methods
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET")
    return res.status(405).json({ error: "Method not allowed" });
  res.status(200).json({ message: `Hello, ${req.query.name ?? "guest"}` });
}
```

```text tab="curl"
/api/hello?name=Rahim → {"message":"Hello, Rahim"}
POST /api/hello → {"error":"Method not allowed"} (405)
```

| Feature | Pages Router | App Router |
| --- | --- | --- |
| Layouts | The Pages Router uses `_app` or a per-page `getLayout` pattern. | The App Router uses nested `layout.tsx` files. |
| Data | The Pages Router uses `getStaticProps`, `getServerSideProps` and `getStaticPaths`. | The App Router uses `async` Server Components, `fetch` options and `generateStaticParams`. |
| API | The Pages Router uses `pages/api/*` with `handler(req, res)`. | The App Router uses `route.ts` with one function per HTTP method. |
| SEO | The Pages Router uses `<Head>` from `next/head`. | The App Router uses the `metadata` export or `generateMetadata`. |
| Router | The Pages Router uses `next/router` (`router.query`). | The App Router uses `next/navigation` (`useParams`, `useSearchParams`). |
| Forms and mutations | The Pages Router posts to an API Route. | The App Router can use Server Actions. |
| Authentication | The Pages Router checks the session in `getServerSideProps`, API Routes or Proxy. | The App Router checks it in a Data Access Layer, Server Actions and Proxy. |

Both routers share `next/image`, `next/font`, `next/script`, `next/link`, Proxy, and automatic code splitting; they can live in the same project during an incremental migration.

## Interview Questions {#interview-questions}

#### How do routing, API Routes, SEO and other features work in the Pages Router?

**Every file in `pages/` is a route (`pages/about.tsx` → `/about`, `pages/posts/[id].tsx` → `/posts/:id`); files in `pages/api/` are API Routes with a single Node-style `handler(req, res)`; `next/head` adds `<title>` and meta tags per page; and `next/router`'s `useRouter` gives the path, query and navigation methods.**

Explained above: [Routing, API Routes and SEO in the Pages Router](#routing-api-routes-and-seo-in-the-pages-router)

## References {#references}

- [Custom App](https://nextjs.org/docs/pages/building-your-application/routing/custom-app) — Next.js documentation (Pages Router), accessed 2026-11-24
- [getStaticProps](https://nextjs.org/docs/pages/building-your-application/data-fetching/get-static-props), [getStaticPaths](https://nextjs.org/docs/pages/api-reference/functions/get-static-paths) and [getServerSideProps](https://nextjs.org/docs/pages/building-your-application/data-fetching/get-server-side-props) — Next.js documentation, accessed 2026-11-24
- [API Routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) — Next.js documentation, accessed 2026-11-24
- [Migrating from the Pages Router to the App Router](https://nextjs.org/docs/app/guides/migrating/app-router-migration) — Next.js documentation, accessed 2026-11-24
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
