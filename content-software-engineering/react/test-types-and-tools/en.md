---
description: React notes on Test Types and Tools: Unit, Integration and End-to-End Tests, Unit-Testing a Reducer.
updated: 2026-11-24
layout: concepts
---

### Unit, Integration and End-to-End Tests {#unit-integration-and-end-to-end-tests}

**A unit test checks one small piece in isolation (a function, a reducer, a Hook); an integration test checks several pieces working together (a form component with its validation and API call, usually with the network mocked); an end-to-end (E2E) test drives the real application in a real browser the way a user would, from the UI to the backend.**

| Basis | Unit test | Integration test | End-to-end test |
| --- | --- | --- | --- |
| Scope | A unit test covers one function or component. | An integration test covers several components and modules together. | An E2E test covers the whole app, browser and backend. |
| Speed | Unit tests are very fast. | Integration tests are fast. | E2E tests are slow. |
| Confidence | Unit tests give confidence in details. | Integration tests give confidence in features. | E2E tests give the most confidence in user flows. |
| Typical tools | Unit tests use Jest or Vitest. | Integration tests use React Testing Library with Jest or Vitest. | E2E tests use Playwright or Cypress. |

**The tools, in one line each:**

1. **Jest** — a test runner and assertion library (`describe`, `it`, `expect`, mocks) widely used for React.
2. **Vitest** — a fast, Vite-based runner with a Jest-compatible API.
3. **React Testing Library** — renders components into a DOM and finds elements the way a user would (by role, label or text), then simulates events.
4. **Playwright** — automates real Chromium, Firefox and WebKit browsers for E2E tests.

**Testing approach:** most tests should be integration-style tests of behaviour ("the user types a wrong email and sees an error"), with unit tests for complex logic and a few E2E tests for critical flows (login, checkout).

### Unit-Testing a Reducer {#unit-testing-a-reducer}

**Keep logic in pure functions (reducers, validators, formatters) and test them by calling them with inputs and asserting the outputs; pure functions need no DOM, no mocks and no React.**

```js tab
const assert = require("node:assert/strict");

function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      return { items: [...state.items, action.item] };
    case "remove":
      return { items: state.items.filter((i) => i.id !== action.id) };
    default:
      return state;
  }
}

const start = { items: [] };
const afterAdd = cartReducer(start, {
  type: "add",
  item: { id: 1, name: "Pen" },
});

assert.deepEqual(afterAdd, { items: [{ id: 1, name: "Pen" }] });
assert.equal(
  start.items.length,
  0,
  "the reducer must not mutate the old state"
);

assert.deepEqual(cartReducer(afterAdd, { type: "remove", id: 1 }), {
  items: [],
});

console.log("all reducer tests passed");
```

```text tab=Output
all reducer tests passed
```

With Jest or Vitest the same checks are written as `test("adds an item", () => { expect(cartReducer(…)).toEqual(…) })`, and the runner reports each test by name.

## Interview Questions {#interview-questions}

#### What are unit, integration and end-to-end tests?

**A unit test checks one small piece in isolation (a function, a reducer, a Hook); an integration test checks several pieces working together (a form component with its validation and API call, usually with the network mocked); an end-to-end (E2E) test drives the real application in a real browser the way a user would, from the UI to the backend.**

Explained above: [Unit, Integration and End-to-End Tests](#unit-integration-and-end-to-end-tests)

#### How do you unit-test logic such as a reducer?

**Keep logic in pure functions (reducers, validators, formatters) and test them by calling them with inputs and asserting the outputs; pure functions need no DOM, no mocks and no React.**

Explained above: [Unit-Testing a Reducer](#unit-testing-a-reducer)

## References {#references}

- [Assert](https://nodejs.org/api/assert.html) — Node.js documentation, accessed 2026-11-24
- [React Testing Library: Introduction](https://testing-library.com/docs/react-testing-library/intro/) — Testing Library documentation (concepts), accessed 2026-11-24
- [Jest: Getting Started](https://jestjs.io/docs/getting-started), [Vitest](https://vitest.dev/guide/) and [Playwright](https://playwright.dev/docs/intro) — documentation (concepts), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
