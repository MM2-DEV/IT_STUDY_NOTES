---
description: Next.js notes on TypeScript Setup: TypeScript Setup and next-env.d.ts.
updated: 2026-11-24
layout: concepts
---

### TypeScript Setup and next-env.d.ts {#typescript-setup-and-next-env-d-ts}

**Next.js supports TypeScript out of the box: `create-next-app` sets it up, or adding a `.ts`/`.tsx` file makes `next dev` create `tsconfig.json` and install the types. `next-env.d.ts` is a generated file that loads Next.js's type definitions (for image and CSS imports and Next.js types); it must not be edited and should be in `.gitignore`.**

1. **Why TypeScript:** errors are caught while typing (wrong props, missing fields, `null` cases), editors autocomplete Next.js APIs, and refactoring a large app is safer.
2. **Type checking:** `next build` fails on type errors; during development the editor or `tsc --watch` checks types (Turbopack only strips them).
3. **Generated route types:** `next dev`, `next build` or `next typegen` generate the global helpers `PageProps`, `LayoutProps` and `RouteContext` from your folders; `typedRoutes: true` also type-checks `<Link href>`.
4. **Custom declarations** go in your own `.d.ts` file referenced from `tsconfig.json`, never in `next-env.d.ts`.
5. TypeScript language questions — `type` vs `interface`, generics, narrowing — are on [Interfaces and Union Types](/software-engineering/typescript/interfaces-and-type-aliases) and [Generic Basics](/software-engineering/typescript/generic-basics).

## Interview Questions {#interview-questions}

#### How do you use TypeScript in Next.js? What is next-env.d.ts?

**Next.js supports TypeScript out of the box: `create-next-app` sets it up, or adding a `.ts`/`.tsx` file makes `next dev` create `tsconfig.json` and install the types. `next-env.d.ts` is a generated file that loads Next.js's type definitions (for image and CSS imports and Next.js types); it must not be edited and should be in `.gitignore`.**

Explained above: [TypeScript Setup and next-env.d.ts](#typescript-setup-and-next-env-d-ts)

## References {#references}

- [TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript) — Next.js documentation (`next-env.d.ts`, `PageProps`, `LayoutProps`, `RouteContext`, typed routes), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
