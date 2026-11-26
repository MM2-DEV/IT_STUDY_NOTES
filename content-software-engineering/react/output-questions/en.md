---
description: React notes on Output Questions: Output: Repeated setCount(count + 1), Output: Repeated Functional Updater, Output: Effect Without a Dependency Array, Output: Stale Counter in setInterval, Output: React.memo Child with an Inline Function.
updated: 2026-11-24
layout: concepts
---

### Output: Repeated setCount(count + 1) {#output-repeated-setcount-count-1}

**The count is 1: all three calls use the same `count` value from the current render (0), so each one schedules "set count to 1", and React batches them into a single re-render.**

```jsx tab do="click:#btn,wait:100"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };
  console.log("render", count);
  return (
    <button id="btn" onClick={handleClick}>
      {count}
    </button>
  );
}

createRoot(document.getElementById("root")).render(<Counter />);
```

```text tab=Output
render 0
render 1
```

### Output: Repeated Functional Updater {#output-repeated-functional-updater}

**The count is 3: each updater function receives the result of the previous one (0 → 1 → 2 → 3), because React queues the functions and runs them in order; there is still only one re-render.**

```jsx tab do="click:#btn,wait:100"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };
  console.log("render", count);
  return (
    <button id="btn" onClick={handleClick}>
      {count}
    </button>
  );
}

createRoot(document.getElementById("root")).render(<Counter />);
```

```text tab=Output
render 0
render 3
```

**Rule:** when the new state depends on the previous state, use the functional updater.

### Output: Effect Without a Dependency Array {#output-effect-without-a-dependency-array}

**It runs after every render: once after the first render (mount) and once after every re-render caused by a click; in development with Strict Mode it also runs one extra time on mount.**

```jsx tab do="click:#btn,click:#btn,wait:100"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect executed");
  });

  return (
    <button id="btn" onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
```

```text tab=Output
Effect executed
Effect executed
Effect executed
```

One mount plus two clicks gave three runs. Add `[]` to run it only on mount, or `[count]` to run it only when `count` changes.

### Output: Stale Counter in setInterval {#output-stale-counter-in-setinterval}

**The effect runs only once (empty dependency array), so the interval callback is a stale closure that always sees `count = 0` and keeps setting the count to 1; fix it with the functional updater `setCount(c => c + 1)`, which always uses the latest value.**

```jsx tab do="wait:800"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);
  const [fixed, setFixed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(count + 1); // stale: count is always 0 here
      setFixed((c) => c + 1); // fixed: uses the latest value
    }, 100);
    return () => clearInterval(timer);
  }, []);

  if (fixed === 5) console.log("count =", count, "| fixed =", fixed);
  return <h1>{count}</h1>;
}

createRoot(document.getElementById("root")).render(<Counter />);
```

```text tab=Output
count = 1 | fixed = 5
```

Other fixes: add `count` to the dependency array (the interval is recreated on every change), or keep the latest value in a ref.

### Output: React.memo Child with an Inline Function {#output-react-memo-child-with-an-inline-function}

**Yes: `onClick={() => console.log("Hello")}` creates a new function on every parent render, so `React.memo`'s shallow prop comparison sees a different prop and re-renders the child; wrap the function in `useCallback` (or define it outside the component) to keep the same reference.**

```jsx tab do="click:#parent,click:#parent,wait:100"
import { memo, useState } from "react";
import { createRoot } from "react-dom/client";

const Child = memo(({ onClick }) => {
  console.log("Child rendered");
  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button id="parent" onClick={() => setCount(count + 1)}>
        {count}
      </button>
      <Child onClick={() => console.log("Hello")} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Parent />);
```

```text tab=Output
Child rendered
Child rendered
Child rendered
```

The child rendered on mount and again after each of the two parent clicks: `memo` did not help, because the prop was a new function every time.

## Interview Questions {#interview-questions}

#### Question 1: What is the count after one click when setCount(count + 1) is called three times?

**The count is 1: all three calls use the same `count` value from the current render (0), so each one schedules "set count to 1", and React batches them into a single re-render.**

Explained above: [Output: Repeated setCount(count + 1)](#output-repeated-setcount-count-1)

#### Question 2: What is the count after one click with the functional updater setCount(prev => prev + 1)?

**The count is 3: each updater function receives the result of the previous one (0 → 1 → 2 → 3), because React queues the functions and runs them in order; there is still only one re-render.**

Explained above: [Output: Repeated Functional Updater](#output-repeated-functional-updater)

#### Question 3: How many times does an effect with no dependency array run?

**It runs after every render: once after the first render (mount) and once after every re-render caused by a click; in development with Strict Mode it also runs one extra time on mount.**

Explained above: [Output: Effect Without a Dependency Array](#output-effect-without-a-dependency-array)

#### Question 4: Why does the counter in setInterval not keep increasing? How do you fix it?

**The effect runs only once (empty dependency array), so the interval callback is a stale closure that always sees `count = 0` and keeps setting the count to 1; fix it with the functional updater `setCount(c => c + 1)`, which always uses the latest value.**

Explained above: [Output: Stale Counter in setInterval](#output-stale-counter-in-setinterval)

#### Question 5: Will a React.memo child re-render when the parent passes an inline function?

**Yes: `onClick={() => console.log("Hello")}` creates a new function on every parent render, so `React.memo`'s shallow prop comparison sees a different prop and re-renders the child; wrap the function in `useCallback` (or define it outside the component) to keep the same reference.**

Explained above: [Output: React.memo Child with an Inline Function](#output-react-memo-child-with-an-inline-function)

## References {#references}

- [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates) — React documentation (Questions 1 and 2), accessed 2026-11-24
- [useEffect](https://react.dev/reference/react/useEffect) — React documentation (Questions 3 and 4), accessed 2026-11-24
- [memo](https://react.dev/reference/react/memo) and [useCallback](https://react.dev/reference/react/useCallback) — React documentation (Question 5), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-24 (read from an archived copy)
