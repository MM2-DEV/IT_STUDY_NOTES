---
description: Next.js notes on What Next.js Is and Why Use It: Next.js vs Plain React.
updated: 2026-11-24
layout: concepts
---

### Next.js vs Plain React {#next-js-vs-plain-react}

**Next.js is a full-stack React framework by Vercel: on top of React it adds file-based routing, server rendering and static generation, React Server Components, data fetching and caching, API endpoints (Route Handlers), Server Actions, and built-in optimisations for images, fonts and scripts — so you get a production-ready app without assembling these pieces yourself.**

1. **Better first load and SEO:** pages can be rendered on the server or at build time, so users and search engines receive real HTML.
2. **Routing included:** folders in `app/` become URLs; layouts, loading and error states are files.
3. **Full-stack:** Server Components can read the database directly, and Route Handlers and Server Actions replace a separate API for many tasks.
4. **Performance by default:** automatic code splitting per route, prefetching of links, and image, font and script optimisation.

| Basis | React | Next.js |
| --- | --- | --- |
| What it is | React is a UI library. | Next.js is a framework built on React. |
| Routing | React needs a router library. | Next.js has built-in file-based routing. |
| Rendering | A plain React app renders in the browser (CSR). | Next.js supports server rendering, static generation, streaming and CSR. |
| Backend code | React has no server side. | Next.js includes Route Handlers, Server Actions and Server Components. |
| Optimisations | With React you configure bundling and optimisation yourself. | Next.js includes image, font and script optimisation and code splitting. |

**Limitations:** more concepts to learn (server vs client components, caching), a Node.js server is needed for dynamic features (or a platform such as Vercel), it is opinionated about structure, and its fast release pace means APIs change between major versions.

## Interview Questions {#interview-questions}

#### What is Next.js, and why use it instead of plain React?

**Next.js is a full-stack React framework by Vercel: on top of React it adds file-based routing, server rendering and static generation, React Server Components, data fetching and caching, API endpoints (Route Handlers), Server Actions, and built-in optimisations for images, fonts and scripts — so you get a production-ready app without assembling these pieces yourself.**

Explained above: [Next.js vs Plain React](#next-js-vs-plain-react)

## References {#references}

- [Next.js Docs: Introduction](https://nextjs.org/docs) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
