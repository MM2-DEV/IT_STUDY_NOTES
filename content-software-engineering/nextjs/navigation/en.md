---
description: Next.js notes on Navigation: Link and router.push vs router.replace.
updated: 2026-11-24
layout: concepts
---

### Link and router.push vs router.replace {#link-and-router-push-vs-router-replace}

**`<Link>` from `next/link` renders an `<a>` tag that navigates on the client without a full page reload and prefetches the linked route when it enters the viewport (in production). `useRouter()` from `next/navigation` navigates from code: `push(url)` adds a history entry, `replace(url)` replaces the current one (Back skips it), and `back()`, `forward()` and `refresh()` do what their names say.**

```tsx
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PageA() {
  const router = useRouter();
  return (
    <main>
      <h1>Page A</h1>
      <Link id="link" href="/nav/b">Go to B (Link)</Link>
      <button id="push" onClick={() => router.push("/nav/b")}>push</button>
      <button id="replace" onClick={() => router.replace("/nav/b")}>
        replace
      </button>
    </main>
  );
}
```

```text tab="In the browser (two fresh runs)"
open /nav/a                | path: /nav/a | history.length: 2
router.push('/nav/b')      | path: /nav/b | history.length: 3
open /nav/a                | path: /nav/a | history.length: 2
router.replace('/nav/b')   | path: /nav/b | history.length: 2
```

1. **Prefer `<Link>`** for anything the user clicks (accessible, prefetched, works with middle-click); use `router.push` after an action, such as after a successful form submit.
2. **`replace`** suits login redirects and filter changes, where Back should not return to the old state.
3. **`router.refresh()`** re-fetches the current route's Server Components without losing client state; it does not clear the server cache.
4. **`redirect()` vs `router.push()`:** `redirect("/login")` from `next/navigation` runs on the **server** (Server Components, Server Actions, Route Handlers) and sends a 307 redirect (303 for a form posted to a Server Action; `permanentRedirect` sends 308); `router.push` runs in the **browser** after an event. Fixed URL moves belong in `next.config` `redirects()` (with `permanent: true` → 308).
5. **App vs Pages Router:** in the App Router import `useRouter` from `next/navigation`; `next/router` (including its singleton `Router` object) is the Pages Router API.

## Interview Questions {#interview-questions}

#### What does Link do? What is the difference between router.push and router.replace?

**`<Link>` from `next/link` renders an `<a>` tag that navigates on the client without a full page reload and prefetches the linked route when it enters the viewport (in production). `useRouter()` from `next/navigation` navigates from code: `push(url)` adds a history entry, `replace(url)` replaces the current one (Back skips it), and `back()`, `forward()` and `refresh()` do what their names say.**

Explained above: [Link and router.push vs router.replace](#link-and-router-push-vs-router-replace)

## References {#references}

- [Link](https://nextjs.org/docs/app/api-reference/components/link) and [useRouter](https://nextjs.org/docs/app/api-reference/functions/use-router) — Next.js documentation, accessed 2026-11-24
- [redirect](https://nextjs.org/docs/app/api-reference/functions/redirect) and [redirects in next.config.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
