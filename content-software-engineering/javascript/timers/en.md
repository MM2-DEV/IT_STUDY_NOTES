---
description: JavaScript notes on Timers: setTimeout, setInterval and Cancelling Timers.
updated: 2026-11-24
layout: concepts
---

### setTimeout, setInterval and Cancelling Timers {#settimeout-setinterval-and-cancelling-timers}

**`setTimeout(fn, delay, ...args)`** runs a function once after at least `delay` milliseconds, and **`setInterval(fn, delay)`** runs it repeatedly every `delay` milliseconds; both return an ID that is passed to `clearTimeout` or `clearInterval` to cancel them.

```js tab
const id = setTimeout(() => {
  console.log("never runs");
}, 100);
clearTimeout(id); // cancelled
let ticks = 0;
const interval = setInterval(() => {
  ticks++;
  console.log("tick", ticks);
  if (ticks === 3) clearInterval(interval); // stop after three ticks
}, 20);
// extra arguments
setTimeout(
  (name) => {
    console.log(`hello ${name}`);
  },
  10,
  "Nadia",
);
```

```text tab=Output
hello Nadia
tick 1
tick 2
tick 3
```

**Drawbacks and pitfalls:**

1. The delay is a **minimum**: a busy main thread delays the callback (shown in [How setTimeout Works](/software-engineering/javascript/runtime-engine-and-web-apis#how-settimeout-works-and-settimeout-fn-0)).
2. `setInterval` does not wait for the previous run to finish; if the callback is slow or asynchronous (an API call), runs can overlap. A **recursive `setTimeout`** (schedule the next run at the end of the current one) avoids this.
3. A timer that is not cleared keeps its callback and everything the callback references in memory — clear timers when a component unmounts (`return () => clearInterval(id)` in a React `useEffect`).
4. Browsers throttle timers in background tabs.

**For animations,** use `requestAnimationFrame(callback)` instead of a timer: the browser calls it just before the next repaint (usually 60 times per second), keeps it in sync with the screen, and pauses it in hidden tabs, which gives smoother animation and saves battery.

## Interview Questions {#interview-questions}

#### How do setTimeout and setInterval work, and how do you cancel them?

**`setTimeout(fn, delay, ...args)`** runs a function once after at least `delay` milliseconds, and **`setInterval(fn, delay)`** runs it repeatedly every `delay` milliseconds; both return an ID that is passed to `clearTimeout` or `clearInterval` to cancel them.

Explained above: [setTimeout, setInterval and Cancelling Timers](#settimeout-setinterval-and-cancelling-timers)

## References {#references}

- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout) — MDN Web Docs (delays longer than specified, nested-timer clamping), accessed 2026-11-23
- [Window.requestAnimationFrame()](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) — MDN Web Docs, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (event-loop coding exercises), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
