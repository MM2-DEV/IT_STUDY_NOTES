---
description: React notes on Server Components: Server Components vs Client Components.
updated: 2026-11-24
layout: concepts
---

### Server Components vs Client Components {#server-components-vs-client-components}

**React Server Components run only on the server (or at build time): they can read databases and files directly, their code is never sent to the browser, and they render to a description that the client merges into the page; Client Components (marked with `"use client"`) are sent to the browser and can use state, effects and event handlers. Server Components cannot use state, effects or event handlers.**

| Basis | Server Component | Client Component |
| --- | --- | --- |
| Where it runs | A Server Component runs on the server only. | A Client Component runs on the server (for the first HTML) and in the browser. |
| JavaScript sent to the browser | A Server Component sends none of its code to the browser. | A Client Component's code is part of the browser bundle. |
| Data access | A Server Component can `await` data and use secrets directly. | A Client Component fetches through APIs. |
| Interactivity | A Server Component cannot use `useState`, `useEffect` or `onClick`. | A Client Component can use state, effects and event handlers. |
| When to use | Use Server Components for data fetching and static content. | Use Client Components for interactive parts (forms, buttons, charts). |

They are used through frameworks such as Next.js App Router, where components are Server Components by default (details on [Server Components and Client Components](/software-engineering/nextjs/server-components-and-client-components)).

## Interview Questions {#interview-questions}

#### What are React Server Components? How are they different from Client Components?

**React Server Components run only on the server (or at build time): they can read databases and files directly, their code is never sent to the browser, and they render to a description that the client merges into the page; Client Components (marked with `"use client"`) are sent to the browser and can use state, effects and event handlers. Server Components cannot use state, effects or event handlers.**

Explained above: [Server Components vs Client Components](#server-components-vs-client-components)

## References {#references}

- [Server Components](https://react.dev/reference/rsc/server-components) and ['use client'](https://react.dev/reference/rsc/use-client) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
