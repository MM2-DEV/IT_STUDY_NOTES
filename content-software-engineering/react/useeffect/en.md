---
description: React notes on useEffect: useEffect and the Dependency Array, The Effect Clean-up Function, Async Effects and Fetching Data, Infinite Effect Loops and Stale Closures, useEffect vs useLayoutEffect.
updated: 2026-11-24
layout: concepts
---

### useEffect and the Dependency Array {#useeffect-and-the-dependency-array}

**`useEffect(setup, deps)` runs side effects — code that talks to the outside world, such as fetching data, subscriptions, timers or changing the document title — after React has committed the render to the screen; the dependency array decides when it runs again.**

```jsx tab do="click:#inc,click:#inc"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Demo() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("no array: after every render", count);
  });
  useEffect(() => {
    console.log("[]: only after mount");
  }, []);
  useEffect(() => {
    console.log("[count]: when count changes", count);
  }, [count]);
  return (
    <button id="inc" onClick={() => setCount(count + 1)}>
      +
    </button>
  );
}

createRoot(document.getElementById("root")).render(<Demo />);
```

```text tab=Output
no array: after every render 0
[]: only after mount
[count]: when count changes 0
no array: after every render 1
[count]: when count changes 1
no array: after every render 2
[count]: when count changes 2
```

| Dependency array | When the effect runs |
| --- | --- |
| None | The effect runs after every render. |
| `[]` | The effect runs once, after the component mounts (and cleans up on unmount). |
| `[a, b]` | The effect runs after mount and whenever `a` or `b` changes (compared with `Object.is`). |

List **every** reactive value (props, state, values derived from them) used inside the effect; the `exhaustive-deps` lint rule checks this.

### The Effect Clean-up Function {#the-effect-clean-up-function}

**The function returned from an effect is its clean-up: React calls it before the effect runs again (with the old values) and when the component unmounts, so that timers, subscriptions, listeners and requests started by the effect are stopped.**

```jsx tab do="click:#room,click:#hide"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function ChatRoom({ roomId }) {
  useEffect(() => {
    console.log("connect to", roomId);
    return () => console.log("disconnect from", roomId); // clean-up
  }, [roomId]);
  return <p>Room {roomId}</p>;
}

function App() {
  const [roomId, setRoomId] = useState("general");
  const [show, setShow] = useState(true);
  return (
    <>
      <button id="room" onClick={() => setRoomId("sales")}>
        switch room
      </button>
      <button id="hide" onClick={() => setShow(false)}>
        close chat
      </button>
      {show && <ChatRoom roomId={roomId} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
```

```text tab=Output
connect to general
disconnect from general
connect to sales
disconnect from sales
```

**Strict Mode:** in development, React mounts, unmounts and mounts every component again, so each effect runs setup → clean-up → setup once more; this reveals missing clean-ups and does not happen in production.

### Async Effects and Fetching Data {#async-effects-and-fetching-data}

**An effect must return either nothing or a clean-up function, but an `async` function returns a promise, so define an async function inside the effect and call it; use an `ignore` flag (or `AbortController`) in the clean-up so that an old response cannot overwrite a newer one.**

```jsx
useEffect(() => {
  let ignore = false; // set when the effect is cleaned up
  async function load() {
    const res = await fetch(`/api/users/${userId}`);
    const data = await res.json();
    if (!ignore) setUser(data); // only the latest request updates state
  }
  load();
  return () => {
    ignore = true;
  };
}, [userId]);
```

In real applications, prefer a data-fetching library (TanStack Query, RTK Query) or a framework (Next.js Server Components), which handle caching, race conditions and loading states (see [Fetching Data and Request States](/software-engineering/react/fetching-data-and-request-states)).

### Infinite Effect Loops and Stale Closures {#infinite-effect-loops-and-stale-closures}

**An infinite loop happens when an effect sets state that is in its own dependency list (or depends on an object or function recreated every render), so every update triggers the effect again; a stale closure happens when an effect or callback keeps using values from the render in which it was created — for example an interval that always sees the first `count`.**

```jsx tab do="wait:1200"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Timers() {
  const [stale, setStale] = useState(0);
  const [fresh, setFresh] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setStale(stale + 1); // BUG: stale is always 0 here (captured at mount)
      setFresh((f) => f + 1); // FIX: updater reads the latest value
    }, 200);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (fresh === 4) console.log("stale =", stale, "| fresh =", fresh);
  }, [fresh, stale]);
  return null;
}

createRoot(document.getElementById("root")).render(<Timers />);
```

```text tab=Output
stale = 1 | fresh = 4
```

**Fixes for stale closures:** use the functional updater, add the value to the dependency array (re-creating the interval), keep the latest value in a `useRef`, or use `useEffectEvent` (React 19.2+) for logic that should read the latest props and state without re-running the effect. **Fixes for infinite loops:** do not set state that the effect depends on unconditionally, compute derived data during render instead of storing it in state, and memoise object or function dependencies (or move them inside the effect).

### useEffect vs useLayoutEffect {#useeffect-vs-uselayouteffect}

**`useEffect` runs after the browser has painted the screen, so it does not block what the user sees; `useLayoutEffect` runs synchronously after the DOM is updated but before the browser paints, so it can measure layout and adjust it without a visible flicker — at the cost of blocking the paint.**

| Basis | `useEffect` | `useLayoutEffect` |
| --- | --- | --- |
| When it runs | `useEffect` runs after the paint. | `useLayoutEffect` runs before the paint. |
| Blocks painting | `useEffect` does not block painting. | `useLayoutEffect` blocks painting until it finishes. |
| Typical use | `useEffect` is used for data fetching, subscriptions, logging and timers. | `useLayoutEffect` is used to measure elements and position tooltips or popovers. |
| Default choice | `useEffect` should be used in almost all cases. | `useLayoutEffect` should be used only when `useEffect` causes a visible flicker. |

## Interview Questions {#interview-questions}

#### What is useEffect? How does the dependency array work?

**`useEffect(setup, deps)` runs side effects — code that talks to the outside world, such as fetching data, subscriptions, timers or changing the document title — after React has committed the render to the screen; the dependency array decides when it runs again.**

Explained above: [useEffect and the Dependency Array](#useeffect-and-the-dependency-array)

#### What is the clean-up function in useEffect?

**The function returned from an effect is its clean-up: React calls it before the effect runs again (with the old values) and when the component unmounts, so that timers, subscriptions, listeners and requests started by the effect are stopped.**

Explained above: [The Effect Clean-up Function](#the-effect-clean-up-function)

#### Why can't the effect function be async? How do you fetch data in useEffect?

**An effect must return either nothing or a clean-up function, but an `async` function returns a promise, so define an async function inside the effect and call it; use an `ignore` flag (or `AbortController`) in the clean-up so that an old response cannot overwrite a newer one.**

Explained above: [Async Effects and Fetching Data](#async-effects-and-fetching-data)

#### What causes an infinite loop in useEffect, and what is a stale closure?

**An infinite loop happens when an effect sets state that is in its own dependency list (or depends on an object or function recreated every render), so every update triggers the effect again; a stale closure happens when an effect or callback keeps using values from the render in which it was created — for example an interval that always sees the first `count`.**

Explained above: [Infinite Effect Loops and Stale Closures](#infinite-effect-loops-and-stale-closures)

#### What is the difference between useEffect and useLayoutEffect?

**`useEffect` runs after the browser has painted the screen, so it does not block what the user sees; `useLayoutEffect` runs synchronously after the DOM is updated but before the browser paints, so it can measure layout and adjust it without a visible flicker — at the cost of blocking the paint.**

Explained above: [useEffect vs useLayoutEffect](#useeffect-vs-uselayouteffect)

## References {#references}

- [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) — React documentation, accessed 2026-11-23
- [useEffect](https://react.dev/reference/react/useEffect), [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects) and [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) — React documentation, accessed 2026-11-23
- [useEffectEvent](https://react.dev/reference/react/useEffectEvent) and [React 19.2](https://react.dev/blog/2025/10/01/react-19-2) — React documentation and blog, accessed 2026-11-23
- [useLayoutEffect](https://react.dev/reference/react/useLayoutEffect) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
