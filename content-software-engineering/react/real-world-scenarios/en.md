---
description: React notes on Real-World Scenarios: Common Scenario Questions.
updated: 2026-11-24
layout: concepts
---

### Common Scenario Questions {#common-scenario-questions}

**Answer scenario questions with a short plan: identify the cause or the requirement, name the React tools that fit, and mention the trade-offs; the answers below are the key points interviewers listen for.**

1. **A dashboard with many widgets, each needing different API data:** make each widget an independent component that fetches its own data (or receives it from a Server Component), load them in parallel, give each its own loading/error state and error boundary, and cache shared data.
2. **A component re-renders because it receives a large object prop:** profile it; check whether the parent creates a new object every render (memoise it with `useMemo`, or pass only the fields needed), and wrap the child in `memo` if it is expensive.
3. **A form with 50 fields is slow:** keep inputs uncontrolled (read with `FormData` or refs) or keep each field's state local, avoid one big state object that re-renders everything on each keystroke, and split the form into sections or steps.
4. **Older search responses overwrite newer ones:** cancel the previous request with `AbortController` in the effect clean-up (or ignore stale responses with a flag), and debounce the input.
5. **Role-based UI permissions:** load the user's roles once, expose a `can(permission)` helper through Context, hide or disable controls accordingly, and always enforce permissions on the server.
6. **A complex modal with tabs and forms:** a portal-based modal with its own reducer for the tab and form state, compound components for the tabs, and focus management.
7. **Prevent losing unsaved changes when a modal closes:** track a "dirty" flag (current values differ from the initial ones); on close, ask for confirmation; also warn on page leave with the `beforeunload` event.
8. **A reusable table with sorting, filtering, pagination and selection:** the `DataTable` on [Coding Challenges](/software-engineering/react/coding-challenges#reusable-table-with-sorting-filtering-and-pagination), with a server-side mode for large data.
9. **Global notifications and API errors:** a notifications Context (or store) with a toast component rendered once at the root; an API wrapper that turns errors into notifications; error boundaries for rendering errors.
10. **Organising an app with 20+ modules:** feature folders with a public `index.ts` each, shared UI and utilities, one API client, consistent state management and lint rules (see [Structuring Large Applications and Component Libraries](/software-engineering/react/structuring-large-applications-and-component-libraries)).
11. **Migrating class components to function components:** migrate gradually (they can coexist), start with leaf components, map lifecycle methods to `useEffect`, extract shared logic into custom Hooks, and keep tests passing.
12. **Real-time updates (WebSockets):** open one connection in an effect (or a shared module), subscribe to events, update state or the data cache, and close the connection in the clean-up; reconnect with backoff.
13. **Large datasets in a data grid:** virtualisation, stable row IDs, incremental updates instead of replacing all data, and server-side paging/filtering for very large sets.
14. **A reusable component library:** small accessible components with consistent props, design tokens, documented states (for example in Storybook), versioned as a shared package.
15. **A production-only bug:** reproduce with production builds and source maps, check error monitoring and logs, compare environments (variables, data, browser), and add a test once fixed.

## Interview Questions {#interview-questions}

#### How would you answer the common React scenario questions?

**Answer scenario questions with a short plan: identify the cause or the requirement, name the React tools that fit, and mention the trade-offs; the answers below are the key points interviewers listen for.**

Explained above: [Common Scenario Questions](#common-scenario-questions)

## References {#references}

- [useEffect](https://react.dev/reference/react/useEffect) — React documentation (Questions 3 and 4), accessed 2026-11-24
- [memo](https://react.dev/reference/react/memo) — React documentation (Question 5), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-24 (read from an archived copy)
