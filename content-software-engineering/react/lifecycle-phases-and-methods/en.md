---
description: React notes on Lifecycle Phases and Methods.
updated: 2026-11-24
layout: concepts
---

### Lifecycle Phases and Methods {#lifecycle-phases-and-methods-2}

**Every component goes through three phases: mounting (created and inserted into the DOM), updating (re-rendered because its props or state changed) and unmounting (removed from the DOM); class components have lifecycle methods that run at each phase, and function components handle the same moments with `useEffect`.**

```jsx tab do="click:#inc,click:#hide"
import { Component, useState } from "react";
import { createRoot } from "react-dom/client";

class Clock extends Component {
  constructor(props) {
    super(props);
    console.log("1. constructor");
    this.state = { ticks: 0 };
  }
  static getDerivedStateFromProps() {
    console.log("2. getDerivedStateFromProps");
    return null;
  }
  shouldComponentUpdate() {
    console.log("shouldComponentUpdate");
    return true;
  }
  render() {
    console.log("3. render", this.props.count);
    return <p>{this.props.count}</p>;
  }
  componentDidMount() {
    console.log("4. componentDidMount (start timers, fetch, subscribe)");
  }
  getSnapshotBeforeUpdate() {
    console.log("getSnapshotBeforeUpdate");
    return null;
  }
  componentDidUpdate() {
    console.log("componentDidUpdate");
  }
  componentWillUnmount() {
    console.log("componentWillUnmount (clean up)");
  }
}

function App() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  return (
    <>
      <button id="inc" onClick={() => setCount(count + 1)}>
        +
      </button>
      <button id="hide" onClick={() => setShow(false)}>
        hide
      </button>
      {show && <Clock count={count} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
```

```text tab=Output
1. constructor
2. getDerivedStateFromProps
3. render 0
4. componentDidMount (start timers, fetch, subscribe)
2. getDerivedStateFromProps
shouldComponentUpdate
3. render 1
getSnapshotBeforeUpdate
componentDidUpdate
componentWillUnmount (clean up)
```

| Phase | Class methods (in order) | Function component equivalent |
| --- | --- | --- |
| Mounting | `constructor` → `getDerivedStateFromProps` → `render` → `componentDidMount`. | Mounting runs the function body, then `useEffect(() => { … }, [])`. |
| Updating | `getDerivedStateFromProps` → `shouldComponentUpdate` → `render` → `getSnapshotBeforeUpdate` → `componentDidUpdate`. | Updating runs the function again, then `useEffect` with dependencies (`[value]`). |
| Unmounting | `componentWillUnmount`. | Unmounting runs the clean-up function returned by `useEffect`. |
| Error handling | `getDerivedStateFromError` and `componentDidCatch`. | Error handling has no Hook; an error-boundary class is still needed. |

**Hook equivalents in one line each:**

1. `componentDidMount` → `useEffect(fn, [])`.
2. `componentDidUpdate` → `useEffect(fn, [deps])`.
3. `componentWillUnmount` → the function **returned** from `useEffect`.
4. `shouldComponentUpdate` → `React.memo`.

The old `componentWillMount`, `componentWillReceiveProps` and `componentWillUpdate` methods are deprecated (renamed `UNSAFE_…`), because they caused bugs with async rendering.

## Interview Questions {#interview-questions}

#### What is the component lifecycle? What are its phases and methods?

**Every component goes through three phases: mounting (created and inserted into the DOM), updating (re-rendered because its props or state changed) and unmounting (removed from the DOM); class components have lifecycle methods that run at each phase, and function components handle the same moments with `useEffect`.**

Explained above: [Lifecycle Phases and Methods](#lifecycle-phases-and-methods-2)

## References {#references}

- [Component](https://react.dev/reference/react/Component) — React documentation (lifecycle methods, setState, legacy APIs), accessed 2026-11-24
- [React Lifecycle Methods diagram](https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/) — a community diagram of the class lifecycle, accessed 2026-11-24
- [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
- [React Interview Questions](https://www.interviewbit.com/react-interview-questions/) — InterviewBit, accessed 2026-11-24 (read from an archived copy)
