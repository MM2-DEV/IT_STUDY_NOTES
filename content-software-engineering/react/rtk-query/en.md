---
description: React notes on RTK Query: RTK Query and Cache Invalidation, Resetting State on Logout and Normalised State.
updated: 2026-11-24
layout: concepts
---

### RTK Query and Cache Invalidation {#rtk-query-and-cache-invalidation}

**RTK Query is the data-fetching and caching layer built into Redux Toolkit: you define API endpoints once, and it generates Hooks (`useGetProductsQuery`, `useAddProductMutation`) that fetch, cache, de-duplicate and refetch data; queries "provide" tags, mutations "invalidate" tags, and every query whose tags are invalidated is refetched automatically.**

1. **Endpoints:** `getProducts` is a **query** that provides the `"Product"` tag; `addProduct` is a **mutation** that invalidates it.
2. **De-duplication:** two components using the same query share one request and one cache entry.
3. **Invalidation:** after `addProduct` succeeds, every query that provides `"Product"` refetches, so lists stay up to date without manual code.
4. **Fine-grained tags:** tags with IDs (`{ type: "Product", id: 7 }`) refetch only the affected items.
5. **Extras:** loading and error flags, polling, refetch on window focus or reconnect, optimistic updates and cache lifetimes.

| Basis | Traditional Redux for API data | RTK Query |
| --- | --- | --- |
| Code | Traditional Redux needs a thunk, three actions and loading/error state for every request. | RTK Query generates Hooks from an endpoint definition. |
| Caching | With traditional Redux, caching and de-duplication must be written by hand. | RTK Query caches and de-duplicates automatically. |
| Refetching after a change | With traditional Redux, you refetch manually. | RTK Query refetches through tag invalidation. |

The same ideas — server state is a cache, mutations invalidate it — are explained on [Kinds of State and Choosing a Tool](/software-engineering/react/kinds-of-state-and-choosing-a-tool).

### Resetting State on Logout and Normalised State {#resetting-state-on-logout-and-normalised-state}

**Reset by wrapping the root reducer so that a `logout` action passes `undefined` as the state, which makes every slice fall back to its initial state; normalised state stores each entity once, in an object keyed by ID plus a list of IDs (`{ ids: [], entities: {} }`), which makes lookups and updates fast and avoids duplicated, inconsistent copies.**

```js tab
const appReducer = (state = { cart: [], user: null }, action) =>
  action.type === "login"
    ? { ...state, user: action.payload }
    : action.type === "add"
      ? { ...state, cart: [...state.cart, action.payload] }
      : state;
const rootReducer = (state, action) =>
  appReducer(action.type === "logout" ? undefined : state, action); // undefined = initial state

let s = rootReducer(undefined, { type: "@@init" });
s = rootReducer(s, { type: "login", payload: "Nadia" });
s = rootReducer(s, { type: "add", payload: "pen" });
console.log(JSON.stringify(s));
s = rootReducer(s, { type: "logout" });
console.log(JSON.stringify(s));

const normalized = {
  ids: [7, 9],
  entities: { 7: { id: 7, name: "Pen" }, 9: { id: 9, name: "Book" } },
};

console.log(normalized.entities[9].name); // O(1) lookup by ID
```

```text tab=Output
{"cart":["pen"],"user":"Nadia"}
{"cart":[],"user":null}
Book
```

Redux Toolkit's `createEntityAdapter` creates and updates normalised state for you.

## Interview Questions {#interview-questions}

#### What is RTK Query? How does cache invalidation work?

**RTK Query is the data-fetching and caching layer built into Redux Toolkit: you define API endpoints once, and it generates Hooks (`useGetProductsQuery`, `useAddProductMutation`) that fetch, cache, de-duplicate and refetch data; queries "provide" tags, mutations "invalidate" tags, and every query whose tags are invalidated is refetched automatically.**

Explained above: [RTK Query and Cache Invalidation](#rtk-query-and-cache-invalidation)

#### How do you reset all Redux state on logout? What is normalised state?

**Reset by wrapping the root reducer so that a `logout` action passes `undefined` as the state, which makes every slice fall back to its initial state; normalised state stores each entity once, in an object keyed by ID plus a list of IDs (`{ ids: [], entities: {} }`), which makes lookups and updates fast and avoids duplicated, inconsistent copies.**

Explained above: [Resetting State on Logout and Normalised State](#resetting-state-on-logout-and-normalised-state)

## References {#references}

- [Redux Essentials, Part 1: Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-24
- [Why Redux Toolkit is How To Use Redux Today](https://redux.js.org/introduction/why-rtk-is-redux-today) — Redux documentation, accessed 2026-11-24
- [createEntityAdapter](https://redux-toolkit.js.org/api/createEntityAdapter) — Redux Toolkit documentation, accessed 2026-11-24
- [RTK Query Overview](https://redux-toolkit.js.org/rtk-query/overview) and [Automated Re-fetching](https://redux-toolkit.js.org/rtk-query/usage/automated-refetching) — Redux Toolkit documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
