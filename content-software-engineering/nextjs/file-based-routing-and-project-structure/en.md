---
description: Next.js notes on File-Based Routing and Project Structure.
updated: 2026-11-24
layout: concepts
---

### File-Based Routing and Project Structure {#file-based-routing-and-project-structure-2}

**In the App Router, every folder inside `app/` is a URL segment, and a folder becomes a publicly accessible route only when it contains a `page.tsx` file; other special files in the same folder (`layout`, `loading`, `error`, `not-found`, `route`) add behaviour to that segment.**

```text
app/
├── layout.tsx               the root layout (required: <html> and <body>)
├── page.tsx                 /
├── (marketing)/about/page.tsx    /about  ("(marketing)" is a route group: not in the URL)
├── blog/[slug]/page.tsx     /blog/:slug          (dynamic segment)
├── shop/[...slug]/page.tsx  /shop/a, /shop/a/b   (catch-all)
├── docs/[[...slug]]/page.tsx   /docs, /docs/a/b  (optional catch-all)
├── dashboard/layout.tsx     shared layout for /dashboard and its children
├── dashboard/page.tsx       /dashboard
├── dashboard/settings/page.tsx  /dashboard/settings
└── api/orders/route.ts      /api/orders  (a Route Handler, no UI)
public/                      static files served from / (for example /logo.png)
```

The real `next build` output for this structure (the API route is left out):

```text tab="next build"
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├   /blog/[slug]
│ ├ ● /blog/hello-nextjs
│ └ ● /blog/react-19
├ ○ /dashboard
├ ○ /dashboard/settings
├ ƒ /docs/[[...slug]]
└ ƒ /shop/[...slug]


○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

1. Files that are not special (components, utilities, tests) can be kept inside `app/` folders safely — only `page` and `route` files are public.
2. **`public/`** holds static files (images, `robots.txt`, favicons) served from the root URL.
3. A `src/` folder can wrap `app/` to separate application code from configuration files.

## Interview Questions {#interview-questions}

#### How does file-based routing work? What is the project structure?

**In the App Router, every folder inside `app/` is a URL segment, and a folder becomes a publicly accessible route only when it contains a `page.tsx` file; other special files in the same folder (`layout`, `loading`, `error`, `not-found`, `route`) add behaviour to that segment.**

Explained above: [File-Based Routing and Project Structure](#file-based-routing-and-project-structure-2)

## References {#references}

- [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) and [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
