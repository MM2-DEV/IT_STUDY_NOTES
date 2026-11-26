---
description: React notes on Testing Async Code, Hooks, Context and Redux: Testing Async Code, Custom Hooks, Context and Redux.
updated: 2026-11-24
layout: concepts
---

### Testing Async Code, Custom Hooks, Context and Redux {#testing-async-code-custom-hooks-context-and-redux}

**For async code, mock the network (a fake `fetch` or a mock server) and wait for the result with `findBy` or `waitFor`; test a custom Hook through a small test component (or a `renderHook` helper); test Context and Redux consumers by rendering them inside a real provider with controlled test data.**

1. **API calls:** replace `fetch` with a function that returns test data (or use Mock Service Worker to intercept requests), render the component, and `await findByText("Rahim")`; also test the loading and error states.
2. **Custom Hooks:** render a tiny component that uses the Hook and displays its result, or use `renderHook` from React Testing Library; drive changes inside `act`.
3. **Context:** wrap the component in the real provider with test values: `render(<AuthContext value={{ user: testUser }}><Header /></AuthContext>)`.
4. **Redux:** create a fresh store for each test with the real reducers and a preloaded state, wrap the component in `<Provider store={store}>`, and assert on the UI (not on internal actions).
5. **Timers:** use fake timers to test debouncing and polling without waiting.

## Interview Questions {#interview-questions}

#### How do you test async code, custom Hooks, Context and Redux?

**For async code, mock the network (a fake `fetch` or a mock server) and wait for the result with `findBy` or `waitFor`; test a custom Hook through a small test component (or a `renderHook` helper); test Context and Redux consumers by rendering them inside a real provider with controlled test data.**

Explained above: [Testing Async Code, Custom Hooks, Context and Redux](#testing-async-code-custom-hooks-context-and-redux)

## References {#references}

- [act](https://react.dev/reference/react/act) — React documentation, accessed 2026-11-24
- [React Testing Library: Introduction](https://testing-library.com/docs/react-testing-library/intro/) and [About Queries](https://testing-library.com/docs/queries/about/) — Testing Library documentation (concepts), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
