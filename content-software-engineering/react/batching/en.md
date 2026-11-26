---
description: React notes on Batching: Automatic Batching.
updated: 2026-11-24
layout: concepts
---

### Automatic Batching {#automatic-batching}

**Batching means React groups several state updates made in the same event into a single re-render; since React 18, batching is automatic everywhere — in event handlers, timeouts, promises and native events — so three `setState` calls cause one render, not three. `flushSync` forces an immediate render when it is really needed.**

```jsx tab do="click:#go,wait:300"
import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

function Form() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  console.log("render", a, b);
  function handleClick() {
    setTimeout(() => {
      // batched: one render (React 18+)
      setA(1);
      setB(1);
      setTimeout(() => {
        flushSync(() => setA(2)); // forced: renders now
        setB(2);
      }, 50);
    }, 0);
  }
  return (
    <button id="go" onClick={handleClick}>
      go
    </button>
  );
}

createRoot(document.getElementById("root")).render(<Form />);
```

```text tab=Output
render 0 0
render 1 1
render 2 1
render 2 2
```

Before React 18, updates inside `setTimeout` or promises were **not** batched. Batching avoids wasted renders and never shows half-updated state.

## Interview Questions {#interview-questions}

#### What is (automatic) batching?

**Batching means React groups several state updates made in the same event into a single re-render; since React 18, batching is automatic everywhere — in event handlers, timeouts, promises and native events — so three `setState` calls cause one render, not three. `flushSync` forces an immediate render when it is really needed.**

Explained above: [Automatic Batching](#automatic-batching)

## References {#references}

- [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates) — React documentation (batching), accessed 2026-11-23
- [flushSync](https://react.dev/reference/react-dom/flushSync) — React documentation, accessed 2026-11-23
- [React 18: Automatic Batching](https://react.dev/blog/2022/03/29/react-v18) — React blog, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
