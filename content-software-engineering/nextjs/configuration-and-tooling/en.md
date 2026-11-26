---
description: Next.js notes on Configuration and Tooling: next.config and Tooling.
updated: 2026-11-24
layout: concepts
---

### next.config and Tooling {#next-config-and-tooling}

**`next.config.ts` (or `.js`/`.mjs`) at the project root configures the framework: redirects, rewrites and headers, image domains, output mode (`standalone`, `export`), environment-specific behaviour and experimental features. Next.js 16 builds with **Turbopack** by default and compiles JavaScript and TypeScript with **SWC**, a Rust compiler that replaces Babel.**

```ts tab="next.config.ts"
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/docs-old/:path*",
        destination: "/docs/:path*",
        permanent: true
      }
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Content-Type-Options", value: "nosniff" }]
      }
    ];
  },
  images: { remotePatterns: [new URL("https://images.example.com/**")] },
};

export default nextConfig;
```

```text tab="curl"
GET /docs-old/intro → 308 http://localhost:3411/docs/intro
GET /about          → X-Content-Type-Options: nosniff
```

1. **Turbopack** is the default bundler for `next dev` and `next build` since v16; a project with a custom `webpack()` config must migrate it or build with `--webpack`.
2. **SWC** handles compiling, minifying and JSX; a custom Babel config is still supported but makes builds slower.
3. **Fast Refresh** updates edited components in the browser instantly during development while keeping their state; a syntax or runtime error shows an overlay.
4. **React Strict Mode** is on by default in the App Router (since 13.5.1): in development it renders components and runs effects twice to expose side-effect bugs.
5. **Type checking** is not done by Turbopack; `next build` runs TypeScript, and `tsc --watch` or the editor checks during development.

## Interview Questions {#interview-questions}

#### What is next.config? What tooling does Next.js use?

**`next.config.ts` (or `.js`/`.mjs`) at the project root configures the framework: redirects, rewrites and headers, image domains, output mode (`standalone`, `export`), environment-specific behaviour and experimental features. Next.js 16 builds with **Turbopack** by default and compiles JavaScript and TypeScript with **SWC**, a Rust compiler that replaces Babel.**

Explained above: [next.config and Tooling](#next-config-and-tooling)

## References {#references}

- [next.config.js](https://nextjs.org/docs/app/api-reference/config/next-config-js), [redirects](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) and [headers](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers) — Next.js documentation, accessed 2026-11-24
- [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack), [reactStrictMode](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactStrictMode) and [Upgrading to Version 16](https://nextjs.org/docs/app/guides/upgrading/version-16) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
