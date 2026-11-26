---
description: Next.js notes on Deployment: Deployment and Production Builds.
updated: 2026-11-24
layout: concepts
---

### Deployment and Production Builds {#deployment-and-production-builds}

**A Next.js app needs only a Node.js server: run `next build` and then `next start`, behind a reverse proxy such as Nginx; for containers use `output: "standalone"` to copy only the files the server needs; platforms such as Vercel deploy from Git with no setup; and an app without server features can be a static export on any CDN.**

| Option | How | Supports |
| --- | --- | --- |
| Node.js server | `next build` and `next start` run the app on a server or VM. | A Node.js server supports every feature. |
| Docker | `output: "standalone"` produces a small server folder for a container image. | Docker supports every feature. |
| Managed platform (Vercel and others) | A platform builds on every Git push and adds a CDN and preview deployments. | A platform supports the features its deployment adapter implements. |
| Static export | `output: "export"` produces files for any static host. | A static export supports only features that need no server. |

**Development vs production:**

1. `next dev` compiles on demand, shows error overlays, Fast Refresh and Strict Mode double rendering; it is slow and not representative.
2. `next build` creates optimised, minified bundles and prerenders static routes; `next start` serves them.
3. **Several server instances** need a shared cache (for ISR and `revalidateTag`) and the same Server Functions encryption key on every instance.
4. Set environment variables in the platform for each environment; `NEXT_PUBLIC_` values are fixed at build time.

## Interview Questions {#interview-questions}

#### How do you deploy a Next.js app? What changes between development and production?

**A Next.js app needs only a Node.js server: run `next build` and then `next start`, behind a reverse proxy such as Nginx; for containers use `output: "standalone"` to copy only the files the server needs; platforms such as Vercel deploy from Git with no setup; and an app without server features can be a static export on any CDN.**

Explained above: [Deployment and Production Builds](#deployment-and-production-builds)

## References {#references}

- [Static Exports](https://nextjs.org/docs/app/guides/static-exports) — Next.js documentation, accessed 2026-11-24
- [Deploying](https://nextjs.org/docs/app/getting-started/deploying), [Deploying to Platforms](https://nextjs.org/docs/app/guides/deploying-to-platforms) and [Self-Hosting](https://nextjs.org/docs/app/guides/self-hosting) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
