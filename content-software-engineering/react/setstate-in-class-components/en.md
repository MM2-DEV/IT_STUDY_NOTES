---
description: React notes on setState in Class Components: Functional setState and the setState Callback.
updated: 2026-11-24
layout: concepts
---

### Functional setState and the setState Callback {#functional-setstate-and-the-setstate-callback}

**`this.setState` is batched and asynchronous, so `this.state` may be stale when several updates depend on it; passing a function `setState(prev => …)` always receives the latest state, and the optional second argument is a callback that runs after the update has been applied and the component re-rendered.**

```jsx tab do="click:#add"
import { Component } from "react";
import { createRoot } from "react-dom/client";

class Counter extends Component {
  state = { a: 0, b: 0 };
  // an arrow class field: this is bound
  handle = () => {
    this.setState({ a: this.state.a + 1 });
    this.setState({ a: this.state.a + 1 }); // both read the same old a
    this.setState((prev) => ({ b: prev.b + 1 }));
    this.setState(
      (prev) => ({ b: prev.b + 1 }),
      // runs after the update
      () => {
        console.log("callback: a =", this.state.a, "| b =", this.state.b);
      }
    );
    console.log("right after setState: a =", this.state.a); // not updated yet
  };
  render() {
    return (
      <button id="add" onClick={this.handle}>
        add
      </button>
    );
  }
}

createRoot(document.getElementById("root")).render(<Counter />);
```

```text tab=Output
right after setState: a = 0
callback: a = 1 | b = 2
```

1. **Object form:** two `setState({ a: this.state.a + 1 })` calls in one event give `a = 1`, not 2.
2. **Function form:** `b` correctly becomes 2.
3. **Callback:** use it (or `componentDidUpdate`) for code that must run after the state is applied.
4. **`this` binding:** event handlers written as normal methods lose `this` when passed as callbacks; use arrow class fields (as above) or bind them in the constructor.
5. **Refs in classes:** `this.inputRef = createRef()` in the constructor and `<input ref={this.inputRef} />`; the element is in `this.inputRef.current` after mounting.

## Interview Questions {#interview-questions}

#### Why should you pass a function to setState? What is the setState callback for?

**`this.setState` is batched and asynchronous, so `this.state` may be stale when several updates depend on it; passing a function `setState(prev => …)` always receives the latest state, and the optional second argument is a callback that runs after the update has been applied and the component re-rendered.**

Explained above: [Functional setState and the setState Callback](#functional-setstate-and-the-setstate-callback)

## References {#references}

- [Component](https://react.dev/reference/react/Component) — React documentation (lifecycle methods, setState, legacy APIs), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
- [React Interview Questions](https://www.interviewbit.com/react-interview-questions/) — InterviewBit, accessed 2026-11-24 (read from an archived copy)
