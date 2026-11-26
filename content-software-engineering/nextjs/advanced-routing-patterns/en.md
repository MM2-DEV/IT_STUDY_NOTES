---
description: Next.js notes on Advanced Routing Patterns: Modal with Intercepting and Parallel Routes.
updated: 2026-11-24
layout: concepts
---

### Modal with Intercepting and Parallel Routes {#modal-with-intercepting-and-parallel-routes}

**Put the modal in a parallel `@modal` slot and, inside it, an intercepting route `(.)photo/[id]` that matches the same URL as the real page: when the user navigates from the feed, Next.js renders the intercepted version — a modal over the feed — while a direct visit or refresh renders the real `photo/[id]` page. The URL is shareable in both cases.**

```text tab="Folders"
app/gallery/
├── layout.tsx               renders {children} and {modal}
├── page.tsx                 the feed, with <Link href="/gallery/photo/7">
├── photo/[id]/page.tsx      the full photo page (direct visit)
└── @modal/
    ├── default.tsx          returns null when no modal is open
    └── (.)photo/[id]/page.tsx   the same URL, shown as a modal
```

```tsx tab="layout.tsx"
export default function Layout({ children, modal }: LayoutProps<"/gallery">) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
```

```tsx tab="@modal/(.)photo/[id]/page.tsx"
// intercepted: shown as a modal over the gallery during client navigation
export default async function PhotoModal({ params }: PageProps<"/gallery/photo/[id]">) {
  const { id } = await params;
  return <dialog open id="modal">Photo {id} (modal)</dialog>;
}
```

```text tab="In the browser"
click Photo 7 in the feed | URL: /gallery/photo/7 | feed shown: true | modal: Photo 7 (modal) | full page: false
direct visit / refresh | URL: /gallery/photo/7 | feed shown: false | modal: none | full page: Photo 7 (full page)
```

1. **`(.)`** intercepts a segment at the same level, `(..)` one level up, `(..)(..)` two levels up, and `(...)` from the `app` root.
2. **`default.tsx`** is required for the slot, so that pages without a modal render `null` instead of a 404.
3. Close the modal with `router.back()`; route groups, parallel routes and intercepting routes are introduced on [Fundamentals and Routing](/software-engineering/nextjs/route-groups-parallel-and-intercepting-routes).

## Interview Questions {#interview-questions}

#### How do you build a modal with intercepting and parallel routes?

**Put the modal in a parallel `@modal` slot and, inside it, an intercepting route `(.)photo/[id]` that matches the same URL as the real page: when the user navigates from the feed, Next.js renders the intercepted version — a modal over the feed — while a direct visit or refresh renders the real `photo/[id]` page. The URL is shareable in both cases.**

Explained above: [Modal with Intercepting and Parallel Routes](#modal-with-intercepting-and-parallel-routes)

## References {#references}

- [Intercepting Routes](https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes) and [Parallel Routes](https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
