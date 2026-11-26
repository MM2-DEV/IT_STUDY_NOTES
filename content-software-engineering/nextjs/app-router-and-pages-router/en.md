---
description: Next.js notes on App Router and Pages Router: App Router vs Pages Router.
updated: 2026-11-24
layout: concepts
---

### App Router vs Pages Router {#app-router-vs-pages-router}

**The App Router (`app/` directory, Next.js 13.4+) is the current routing system: it is built on React Server Components, supports nested layouts, streaming, Server Actions and per-segment loading and error files; the Pages Router (`pages/` directory) is the original system, where every page is a Client Component and data is loaded with `getServerSideProps` or `getStaticProps`.**

| Basis | App Router (`app/`) | Pages Router (`pages/`) |
| --- | --- | --- |
| Components | In the App Router, components are Server Components by default. | In the Pages Router, all components are Client Components. |
| Data fetching | In the App Router, Server Components `await` data directly. | In the Pages Router, data is loaded with `getServerSideProps`, `getStaticProps` and `getStaticPaths`. |
| Layouts | The App Router has nested layouts that keep their state between pages. | The Pages Router has one `_app` wrapper and per-page layouts by convention. |
| Loading and errors | The App Router has `loading.tsx` and `error.tsx` per route segment. | The Pages Router uses custom `_error` and 404 pages. |
| Mutations | The App Router supports Server Actions. | The Pages Router uses API routes in `pages/api`. |
| Status | The App Router is recommended for new projects. | The Pages Router is still supported for existing apps. |

**Both can be used in the same project**, which allows gradual migration: move one route at a time from `pages/` to `app/`, starting with leaf pages and layouts. (The Pages Router is covered on [Custom App, Document and Error Pages](/software-engineering/nextjs/custom-app-document-and-error-pages).)

## Interview Questions {#interview-questions}

#### What is the difference between the App Router and the Pages Router?

**The App Router (`app/` directory, Next.js 13.4+) is the current routing system: it is built on React Server Components, supports nested layouts, streaming, Server Actions and per-segment loading and error files; the Pages Router (`pages/` directory) is the original system, where every page is a Client Component and data is loaded with `getServerSideProps` or `getStaticProps`.**

Explained above: [App Router vs Pages Router](#app-router-vs-pages-router)

## References {#references}

- [Next.js Docs: Introduction](https://nextjs.org/docs) — Next.js documentation, accessed 2026-11-24
- [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) and [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) — Next.js documentation, accessed 2026-11-24
- [loading.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading) and [error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
