---
description: React notes on Kinds of State and Choosing a Tool: State Management and Kinds of State, Organising State in a Large Application.
updated: 2026-11-24
layout: concepts
---

### State Management and Kinds of State {#state-management-and-kinds-of-state}

**State management is how an application stores, updates and shares the data that changes while it runs; choosing the right tool starts with the kind of state: local UI state, shared client state, server (API) state, URL state and form state.**

| Kind of state | Example | Best tool |
| --- | --- | --- |
| Local UI state | An open dropdown or an input's text is local UI state. | `useState` or `useReducer` in the component. |
| Shared client state | The theme, the signed-in user or a cart is shared client state. | Context for rarely changing data; Redux Toolkit or Zustand for frequently changing data. |
| Server state | Products or orders fetched from an API are server state. | A data-fetching cache: TanStack Query, RTK Query, or Next.js Server Components. |
| URL state | Filters, sorting, page number and the selected tab are URL state. | The query string (`useSearchParams`). |
| Form state | Field values, errors and dirty flags are form state. | React Hook Form or controlled inputs. |

**Server state vs client state:** server state is a **copy** of data owned by the backend — it can be stale, needs caching, refetching and invalidation — while client state is owned entirely by the browser. Keeping API data in Redux by hand is a common mistake; a data-fetching library handles caching and refetching for you.

### Organising State in a Large Application {#organising-state-in-a-large-application}

**Put each kind of state where it belongs: authentication and permissions in a small global store (Context or Redux) loaded once and kept in sync with the server session; API data in a data-fetching cache (RTK Query or TanStack Query) with invalidation; filters and pagination in the URL; and UI details local to their components.**

1. **Auth:** the server owns the session (an `HttpOnly` cookie); the client keeps only the current user and roles, loaded on start-up (so it survives a page refresh) and cleared on logout.
2. **Permissions:** derive them from the user's roles with a selector or a `usePermission("orders.delete")` Hook; the backend must still enforce them.
3. **API data:** RTK Query or TanStack Query, with tags or query keys for invalidation after mutations.
4. **Filters:** the URL query string, so that a view can be shared and the Back button works.
5. **Keep global state small:** most state should stay local; derive values (totals, filtered lists) instead of storing them.

## Interview Questions {#interview-questions}

#### What is state management? What kinds of state are there?

**State management is how an application stores, updates and shares the data that changes while it runs; choosing the right tool starts with the kind of state: local UI state, shared client state, server (API) state, URL state and form state.**

Explained above: [State Management and Kinds of State](#state-management-and-kinds-of-state)

#### How would you organise state in a large application (auth, permissions, filters, API data)?

**Put each kind of state where it belongs: authentication and permissions in a small global store (Context or Redux) loaded once and kept in sync with the server session; API data in a data-fetching cache (RTK Query or TanStack Query) with invalidation; filters and pagination in the URL; and UI details local to their components.**

Explained above: [Organising State in a Large Application](#organising-state-in-a-large-application)

## References {#references}

- [Managing State](https://react.dev/learn/managing-state) and [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context) — React documentation, accessed 2026-11-23
- [Redux Essentials: Redux Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-23
- [Zustand](https://zustand.docs.pmnd.rs/) — Zustand documentation, accessed 2026-11-23
- [TanStack Query: Does this replace client state?](https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state) — TanStack documentation (server vs client state), accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
