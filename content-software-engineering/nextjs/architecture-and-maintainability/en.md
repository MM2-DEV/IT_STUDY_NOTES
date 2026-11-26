---
description: Next.js notes on Architecture and Maintainability: Scalable Structure with Consistent Loading and Error Handling.
updated: 2026-11-24
layout: concepts
---

### Scalable Structure with Consistent Loading and Error Handling {#scalable-structure-with-consistent-loading-and-error-handling}

**Organise by feature and by layer: routes in `app/` stay thin and only compose UI; data access, validation and authorisation live in server-only modules (`lib/` or `server/`); shared types and UI components have their own folders; and every route segment that loads data has a `loading.tsx` and an `error.tsx`, so loading and failure behave the same way everywhere.**

```text tab="Project structure"
app/
├── (shop)/products/[id]/
│   ├── page.tsx          composes the UI; calls getProduct()
│   ├── loading.tsx       skeleton while data loads
│   ├── error.tsx         "Try again" boundary for this segment
│   └── AddToCart.tsx     small Client Component
├── api/webhooks/route.ts public HTTP endpoints only
└── layout.tsx
lib/
├── dal.ts                data access + authorisation (server only)
├── actions.ts            Server Actions (validate, authorise, revalidate)
└── types.ts              shared types and type guards
components/ui/            reusable presentational components
```

1. **One route, separate concerns:** data loading (Server Component or DAL), metadata (`generateMetadata`), UI (Server Components), interaction (small Client Components), mutations (Server Actions) and errors (`error.tsx`, `not-found.tsx`).
2. **Consistent API errors:** one `apiFetch` helper or DAL function that throws typed errors; Route Handlers return the same JSON error shape (`{ error, code }`) with correct status codes.
3. **Consistent loading:** `loading.tsx` per segment plus `<Suspense>` around slow widgets; skeletons that match the final layout (no layout shift).
4. **Code review checklist:** is `"use client"` as low as possible; are secrets server-only; is every Server Action authorised and validated; is the caching and revalidation of new data correct; are loading and error states handled; is the route static or dynamic on purpose?

## Interview Questions {#interview-questions}

#### How would you structure a scalable Next.js app with consistent loading and error handling?

**Organise by feature and by layer: routes in `app/` stay thin and only compose UI; data access, validation and authorisation live in server-only modules (`lib/` or `server/`); shared types and UI components have their own folders; and every route segment that loads data has a `loading.tsx` and an `error.tsx`, so loading and failure behave the same way everywhere.**

Explained above: [Scalable Structure with Consistent Loading and Error Handling](#scalable-structure-with-consistent-loading-and-error-handling)

## References {#references}

- [Project structure](https://nextjs.org/docs/app/getting-started/project-structure) and [Error Handling](https://nextjs.org/docs/app/getting-started/error-handling) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
