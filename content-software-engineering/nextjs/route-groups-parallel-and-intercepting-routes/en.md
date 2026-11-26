---
description: Next.js notes on Route Groups, Parallel and Intercepting Routes: Route Groups, Nested Layouts, Parallel and Intercepting Routes.
updated: 2026-11-24
layout: concepts
---

### Route Groups, Nested Layouts, Parallel and Intercepting Routes {#route-groups-nested-layouts-parallel-and-intercepting-routes}

**A route group `(name)` organises folders or shares a layout without adding a URL segment; nested layouts are created by putting a `layout.tsx` in any folder, so its pages share that UI; parallel routes (`@slot` folders) render several pages in the same layout at once; and intercepting routes (`(.)photo/[id]`) show a route inside the current page — typically as a modal — while a direct visit shows the full page.**

1. **Route groups:** `app/(marketing)/about` and `app/(shop)/cart` can have different layouts while the URLs stay `/about` and `/cart`.
2. **Nested layouts:** `app/dashboard/layout.tsx` wraps `/dashboard` and `/dashboard/settings` (the `Dashboard menu` output in [Dynamic Routes and Route Segments](/software-engineering/nextjs/dynamic-routes-and-route-segments)) and keeps its state when switching between them.
3. **Parallel routes:** `app/dashboard/@analytics/page.tsx` and `@team/page.tsx` are passed to the dashboard layout as `analytics` and `team` props and can load, stream and error independently; a `default.tsx` provides the fallback for unmatched slots on a full page load.
4. **Intercepting routes:** clicking a photo in a feed opens `/photo/7` as a modal over the feed (the URL changes and is shareable), while opening `/photo/7` directly shows the full photo page. They are usually combined with a parallel `@modal` slot.

## Interview Questions {#interview-questions}

#### What are route groups, nested layouts, parallel routes and intercepting routes?

**A route group `(name)` organises folders or shares a layout without adding a URL segment; nested layouts are created by putting a `layout.tsx` in any folder, so its pages share that UI; parallel routes (`@slot` folders) render several pages in the same layout at once; and intercepting routes (`(.)photo/[id]`) show a route inside the current page — typically as a modal — while a direct visit shows the full page.**

Explained above: [Route Groups, Nested Layouts, Parallel and Intercepting Routes](#route-groups-nested-layouts-parallel-and-intercepting-routes)

## References {#references}

- [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) and [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) — Next.js documentation, accessed 2026-11-24
- [Route Groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups), [Parallel Routes](https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes) and [Intercepting Routes](https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
