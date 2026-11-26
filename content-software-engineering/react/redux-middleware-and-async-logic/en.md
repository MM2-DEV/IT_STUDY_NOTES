---
description: React notes on Redux Middleware and Async Logic: Middleware and Thunks, Redux Thunk vs Redux Saga.
updated: 2026-11-24
layout: concepts
---

### Middleware and Thunks {#middleware-and-thunks}

**Middleware is code that sits between dispatching an action and the reducer, so it can log, change, delay or stop actions and perform side effects; a thunk is a function dispatched instead of an action object, which the thunk middleware calls with `dispatch` and `getState`, so it can run async logic such as an API call and dispatch real actions (pending, fulfilled, rejected) when done.**

```js tab
// the middleware chain: store => next => action
function applyMiddleware(store, ...middlewares) {
  let dispatch = store.dispatch;
  for (const m of middlewares.reverse())
    dispatch = m({ getState: store.getState, dispatch: (a) => dispatch(a) })(
      dispatch
    );
  return { ...store, dispatch };
}

const logger = () => (next) => (action) => {
  console.log("action:", action.type ?? "(thunk)");
  return next(action);
};

const thunk =
  ({ dispatch, getState }) =>
  (next) =>
  (action) =>
    typeof action === "function" ? action(dispatch, getState) : next(action);

function reducer(state = { status: "idle", user: null }, action) {
  switch (action.type) {
    case "user/pending":
      return { ...state, status: "loading" };
    case "user/fulfilled":
      return { status: "succeeded", user: action.payload };
    default:
      return state;
  }
}

let state = reducer(undefined, {});
const base = {
  getState: () => state,
  dispatch: (a) => {
    state = reducer(state, a);
    return a;
  },
};

const store = applyMiddleware(base, thunk, logger);

// a thunk: async logic, then real actions
const fetchUser = (id) => async (dispatch) => {
  dispatch({ type: "user/pending" });
  const user = await new Promise((r) =>
    setTimeout(() => {
      r({ id, name: "Rahim" });
    }, 20)
  );
  dispatch({ type: "user/fulfilled", payload: user });
};

store
  .dispatch(fetchUser(7))
  .then(() => console.log(JSON.stringify(store.getState())));
```

```text tab=Output
action: user/pending
action: user/fulfilled
{"status":"succeeded","user":{"id":7,"name":"Rahim"}}
```

In Redux Toolkit, the thunk middleware is included by default, and `createAsyncThunk` generates the pending/fulfilled/rejected actions for you.

### Redux Thunk vs Redux Saga {#redux-thunk-vs-redux-saga}

**Thunks are simple functions (usually `async`) that run side effects and dispatch actions — enough for most API calls; Redux Saga uses generator functions that listen for actions and describe complex async flows (cancellation, races, debouncing, background polling) declaratively, at the cost of more concepts.**

| Basis | Redux Thunk | Redux Saga |
| --- | --- | --- |
| Style | A thunk is a plain function, often `async`. | A saga is a generator that yields effects such as `call`, `put` and `takeLatest`. |
| Learning curve | Thunks are easy to learn. | Sagas need knowledge of generators and effects. |
| Complex flows | Thunks make cancellation and races harder. | Sagas handle cancellation, races and debouncing well. |
| Included in Redux Toolkit | Thunk is included by default. | Saga is a separate library. |

## Interview Questions {#interview-questions}

#### What is middleware? What is a thunk?

**Middleware is code that sits between dispatching an action and the reducer, so it can log, change, delay or stop actions and perform side effects; a thunk is a function dispatched instead of an action object, which the thunk middleware calls with `dispatch` and `getState`, so it can run async logic such as an API call and dispatch real actions (pending, fulfilled, rejected) when done.**

Explained above: [Middleware and Thunks](#middleware-and-thunks)

#### What is the difference between Redux Thunk and Redux Saga?

**Thunks are simple functions (usually `async`) that run side effects and dispatch actions — enough for most API calls; Redux Saga uses generator functions that listen for actions and describe complex async flows (cancellation, races, debouncing, background polling) declaratively, at the cost of more concepts.**

Explained above: [Redux Thunk vs Redux Saga](#redux-thunk-vs-redux-saga)

## References {#references}

- [Redux Essentials, Part 1: Overview and Concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — Redux documentation, accessed 2026-11-24
- [Why Redux Toolkit is How To Use Redux Today](https://redux.js.org/introduction/why-rtk-is-redux-today) — Redux documentation, accessed 2026-11-24
- [Middleware](https://redux.js.org/understanding/history-and-design/middleware) — Redux documentation, accessed 2026-11-24
- [createAsyncThunk](https://redux-toolkit.js.org/api/createAsyncThunk) — Redux Toolkit documentation, accessed 2026-11-24
- [Redux-Saga](https://redux-saga.js.org/) — Redux-Saga documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
