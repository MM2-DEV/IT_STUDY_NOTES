---
description: React notes on React Testing Library: Testing Components with React Testing Library, getBy vs queryBy vs findBy, Testing a Form with Validation.
updated: 2026-11-24
layout: concepts
---

### Testing Components with React Testing Library {#testing-components-with-react-testing-library}

**Render the component into a DOM container, find elements the way a user would (by text, label or role), simulate user actions such as clicks and typing, and assert on what the user sees; React Testing Library does exactly this with helper functions, and wraps updates in React's `act` so that state changes are applied before the assertions.**

```jsx tab
import { act, useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true; // tell React this is a test
const container = document.createElement("div");
document.body.append(container);
const getByText = (text) =>
  [...container.querySelectorAll("*")].find((el) => el.textContent === text);

act(() => createRoot(container).render(<Counter />)); // render
console.log(getByText("Count: 0") ? "PASS starts at 0" : "FAIL");
act(() => getByText("Increment").click()); // user clicks
console.log(getByText("Count: 1") ? "PASS increments to 1" : "FAIL");
```

```text tab=Output
PASS starts at 0
PASS increments to 1
```

With React Testing Library this test is: `render(<Counter />)`, `await user.click(screen.getByRole("button", { name: "Increment" }))`, `expect(screen.getByText("Count: 1")).toBeInTheDocument()`.

**Principles:** test **behaviour, not implementation** — do not check state variables or private functions; query by **role and label** first (which also checks accessibility); and avoid relying on CSS classes or component structure.

### getBy vs queryBy vs findBy {#getby-vs-queryby-vs-findby}

**`getBy…` returns the element and throws if it is not found (for elements that must be there), `queryBy…` returns `null` if it is not found (for asserting that something is absent), and `findBy…` returns a promise that waits until the element appears (for content that shows up asynchronously).**

| Query | When not found | Waits | Use it to |
| --- | --- | --- | --- |
| `getBy…` | `getBy` throws an error. | `getBy` does not wait. | `getBy` checks that something is on the screen now. |
| `queryBy…` | `queryBy` returns `null`. | `queryBy` does not wait. | `queryBy` checks that something is **not** on the screen. |
| `findBy…` | `findBy` rejects after a timeout. | `findBy` waits (polls) until it appears. | `findBy` checks content that appears after an API call or timer. |

Each has an `…All…` version (`getAllBy`) that returns an array.

### Testing a Form with Validation {#testing-a-form-with-validation}

**Render the form, type invalid values and submit, then assert that the error messages appear and that the submit handler (or API call) was not called; then type valid values, submit, and assert that the handler was called with the right data — always through the UI, as a user would.**

1. Find inputs by their **label** (`getByLabelText("Email")`), which also checks that labels are connected.
2. Type with a user-event helper so that real `input` and `change` events fire.
3. Pass a mock function as `onSubmit` and assert how it was called.
4. Check accessibility: errors have `role="alert"` and inputs have `aria-invalid`.

## Interview Questions {#interview-questions}

#### How do you test a React component? What does React Testing Library do?

**Render the component into a DOM container, find elements the way a user would (by text, label or role), simulate user actions such as clicks and typing, and assert on what the user sees; React Testing Library does exactly this with helper functions, and wraps updates in React's `act` so that state changes are applied before the assertions.**

Explained above: [Testing Components with React Testing Library](#testing-components-with-react-testing-library)

#### What is the difference between getBy, queryBy and findBy?

**`getBy…` returns the element and throws if it is not found (for elements that must be there), `queryBy…` returns `null` if it is not found (for asserting that something is absent), and `findBy…` returns a promise that waits until the element appears (for content that shows up asynchronously).**

Explained above: [getBy vs queryBy vs findBy](#getby-vs-queryby-vs-findby)

#### How do you test a form with validation?

**Render the form, type invalid values and submit, then assert that the error messages appear and that the submit handler (or API call) was not called; then type valid values, submit, and assert that the handler was called with the right data — always through the UI, as a user would.**

Explained above: [Testing a Form with Validation](#testing-a-form-with-validation)

## References {#references}

- [act](https://react.dev/reference/react/act) — React documentation, accessed 2026-11-24
- [React Testing Library: Introduction](https://testing-library.com/docs/react-testing-library/intro/) and [About Queries](https://testing-library.com/docs/queries/about/) — Testing Library documentation (concepts), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
