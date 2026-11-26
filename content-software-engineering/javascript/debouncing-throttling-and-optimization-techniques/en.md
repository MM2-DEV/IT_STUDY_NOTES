---
description: JavaScript notes on Debouncing, Throttling and Optimization Techniques: Debouncing vs Throttling, Memoization, Lazy Evaluation, Big O Notation, Blocking vs Non-Blocking Operations, Optimizing a Slow JavaScript Application.
updated: 2026-11-24
layout: concepts
---

### Debouncing vs Throttling {#debouncing-vs-throttling}

**Debouncing** delays running a function until a certain time has passed **without** new calls — so a burst of events produces **one** call at the end (for example, search after the user stops typing); **throttling** runs a function **at most once per time interval**, no matter how many events arrive (for example, handling scroll events every 250 ms).

```js tab
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // cancel the previous call
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
function throttle(fn, interval) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    // run at most once per interval
    if (now - last >= interval) {
      last = now;
      fn.apply(this, args);
    }
  };
}
const start = Date.now();
const t = () => `${Math.round((Date.now() - start) / 100) * 100}ms`;
const search = debounce((q) => {
  console.log(`debounced search "${q}" at ${t()}`);
}, 300);
const onScroll = throttle((n) => {
  console.log(`throttled scroll #${n} at ${t()}`);
}, 250);
// simulate typing "react" (one key every 100 ms) and 10 scroll events (every 100 ms)
"react".split("").forEach((_, i) => {
  setTimeout(() => {
    search("react".slice(0, i + 1));
  }, i * 100);
});
for (let i = 1; i <= 10; i++) {
  setTimeout(
    () => {
      onScroll(i);
    },
    (i - 1) * 100,
  );
}
```

```text tab=Output
throttled scroll #1 at 0ms
throttled scroll #4 at 300ms
throttled scroll #7 at 600ms
debounced search "react" at 700ms
throttled scroll #10 at 900ms
```

1. **Debounce:** five keystrokes (at 0–400 ms) caused **one** search, 300 ms after the last key, with the final value `"react"`.
2. **Throttle:** ten scroll events caused four calls, spaced at least 250 ms apart.
3. Both use a **closure** to remember the timer or the last run time, and `fn.apply(this, args)` to keep `this` and the arguments.

| Basis | Debounce | Throttle |
| --- | --- | --- |
| Behaviour | Debounce waits for a pause and then runs once. | Throttle runs at a steady maximum rate during the events. |
| Typical uses | Debounce is used for search-as-you-type, auto-save and form validation while typing. | Throttle is used for scroll, resize, mouse-move, drag and infinite-scroll checks. |

In production, the Lodash `debounce` and `throttle` functions also support leading and trailing calls and cancellation. In React, keep the debounced function stable with `useMemo` or `useRef`, or debounce the value with a `useDebounce` hook.

### Memoization {#memoization}

**Memoization** is an optimisation technique that stores the results of a function call in a cache keyed by its arguments, so that a later call with the same arguments returns the cached result instead of computing it again; it works only for **pure** functions.

```js tab
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
let calls = 0;
const fib = memoize((n) => {
  calls++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
});
console.log(fib(50), "computed with", calls, "calls");
let slowCalls = 0;
const slowFib = (n) => {
  slowCalls++;
  return n < 2 ? n : slowFib(n - 1) + slowFib(n - 2);
};
console.log(slowFib(25), "without memoization:", slowCalls, "calls");
```

```text tab=Output
12586269025 computed with 51 calls
75025 without memoization: 242785 calls
```

Plain recursive Fibonacci is O(2ⁿ) — 242,785 calls already for `n = 25`; with memoization each value is computed once, so `fib(50)` needs only 51 calls (O(n)). **Trade-off:** memoization uses memory, and the cache must have a limit for functions called with many different arguments. React's `useMemo`, `useCallback` and `React.memo` apply the same idea to rendering.

### Lazy Evaluation {#lazy-evaluation}

**Lazy evaluation** is delaying the computation of a value until it is actually needed, and computing only as much as is needed; in JavaScript it is done with generators, iterators, short-circuit operators, getters and lazy loading.

```js tab
// infinite, but lazy
function* naturals() {
  let n = 1;
  while (true) yield n++;
}
function* map(it, fn) {
  for (const x of it) yield fn(x);
}
function* take(it, count) {
  if (count <= 0) return;
  // stop without pulling an extra value
  for (const x of it) {
    yield x;
    if (--count === 0) return;
  }
}
let computed = 0;
const squares = map(naturals(), (n) => {
  computed++;
  return n * n;
});
console.log([...take(squares, 5)], "values computed:", computed);
```

```text tab=Output
[ 1, 4, 9, 16, 25 ] values computed: 5
```

The sequence is infinite, but only five squares were ever computed. An array method chain (`.map().filter()`) is **eager**: it processes the whole array at every step. Other lazy techniques: `a && expensive()` (short-circuit), lazy loading of images and modules, and creating expensive objects only on first use.

### Big O Notation {#big-o-notation}

**Big O notation** describes how the running time (or memory use) of an algorithm grows as the input size `n` grows, ignoring constant factors; it is used to compare algorithms — for example, O(1) constant, O(log n), O(n) linear, O(n log n) and O(n²) quadratic.

| Big O | Name | JavaScript example |
| --- | --- | --- |
| O(1) | Constant | `map.get(key)`, `set.has(x)`, `arr[i]`, `arr.push(x)` |
| O(log n) | Logarithmic | Binary search in a sorted array |
| O(n) | Linear | `arr.includes(x)`, `arr.indexOf(x)`, one loop, `map`/`filter` |
| O(n log n) | Linearithmic | `arr.sort()` |
| O(n²) | Quadratic | A loop inside a loop, such as `arr.filter(x => other.includes(x))` |

```js tab
const ids = Array.from({ length: 100_000 }, (_, i) => i);
const idSet = new Set(ids);
const lookups = Array.from({ length: 10_000 }, (_, i) => i * 7);
let t = performance.now();
let found = lookups.filter((x) => ids.includes(x)).length; // O(n) per lookup -> O(n*m)
const arrayMs = performance.now() - t;
t = performance.now();
found = lookups.filter((x) => idSet.has(x)).length; // O(1) per lookup -> O(m)
const setMs = performance.now() - t;
console.log(
  "found",
  found,
  "| Set is faster:",
  setMs < arrayMs,
  "| at least 10x faster:",
  arrayMs / setMs > 10,
);
```

```text tab=Output
found 10000 | Set is faster: true | at least 10x faster: true
```

The most common front-end performance fix is exactly this: replace a nested search (`includes` or `find` inside a loop, O(n²)) with a `Set` or `Map` lookup built once (O(n)).

### Blocking vs Non-Blocking Operations {#blocking-vs-non-blocking-operations}

**A blocking (synchronous) operation makes the program wait until it finishes before running the next line, so nothing else can happen meanwhile; a non-blocking (asynchronous) operation starts the work, lets the program continue immediately, and delivers the result later through a callback, a promise or `await`.**

```js tab
const fs = require("node:fs");
fs.writeFileSync("demo.txt", "hello");
console.log("1. start");
const data = fs.readFileSync("demo.txt", "utf8"); // blocking: waits here
console.log("2. sync read:", data);
// non-blocking: callback later
fs.readFile("demo.txt", "utf8", (err, text) => {
  console.log("4. async read:", text);
  fs.unlinkSync("demo.txt");
});
console.log("3. code after readFile runs first");
```

```text tab=Output
1. start
2. sync read: hello
3. code after readFile runs first
4. async read: hello
```

On a server, a blocking call stops **every** request, because there is only one main thread; in a browser, it freezes the page. Use the asynchronous APIs for I/O, and move long CPU-heavy work to a Web Worker or worker thread (see [Workers and Progressive Web Apps](/software-engineering/javascript/workers-and-progressive-web-apps)).

### Optimizing a Slow JavaScript Application {#optimizing-a-slow-javascript-application}

**First measure to find the real bottleneck (DevTools Performance panel, Lighthouse, the Network tab), then fix the biggest cause: reduce and split the JavaScript that is loaded, avoid unnecessary work on the main thread, fix inefficient algorithms and DOM updates, and cache results.**

1. **Measure first:** record a profile in the Performance panel; look for **long tasks** (over 50 ms), slow functions, layout thrashing and large scripts; check Core Web Vitals in Lighthouse.
2. **Load less JavaScript:** code-split by route, lazy-load heavy components and libraries with dynamic `import()`, remove unused dependencies, and enable tree shaking and minification.
3. **Make the algorithms efficient:** replace nested loops with `Map`/`Set` lookups, avoid repeated work inside loops, and memoize expensive pure calculations.
4. **Reduce DOM work:** batch DOM updates, avoid layout thrashing, **virtualize** long lists (render only the visible rows), and use event delegation.
5. **Limit frequent events:** debounce input handlers and throttle scroll and resize handlers.

**For a large array-processing operation:** use a single pass instead of chaining several `map`/`filter` calls over huge arrays, use `Map`/`Set` for lookups, process in **chunks** (yielding to the event loop between chunks with `setTimeout` or `scheduler.yield()` so the page stays responsive) or in a Web Worker, and paginate or stream data instead of loading everything at once.

## Interview Questions {#interview-questions}

#### What are debouncing and throttling? What is the difference?

**Debouncing** delays running a function until a certain time has passed **without** new calls — so a burst of events produces **one** call at the end (for example, search after the user stops typing); **throttling** runs a function **at most once per time interval**, no matter how many events arrive (for example, handling scroll events every 250 ms).

Explained above: [Debouncing vs Throttling](#debouncing-vs-throttling)

#### What is memoization?

**Memoization** is an optimisation technique that stores the results of a function call in a cache keyed by its arguments, so that a later call with the same arguments returns the cached result instead of computing it again; it works only for **pure** functions.

Explained above: [Memoization](#memoization)

#### What is lazy evaluation?

**Lazy evaluation** is delaying the computation of a value until it is actually needed, and computing only as much as is needed; in JavaScript it is done with generators, iterators, short-circuit operators, getters and lazy loading.

Explained above: [Lazy Evaluation](#lazy-evaluation)

#### What is Big O notation?

**Big O notation** describes how the running time (or memory use) of an algorithm grows as the input size `n` grows, ignoring constant factors; it is used to compare algorithms — for example, O(1) constant, O(log n), O(n) linear, O(n log n) and O(n²) quadratic.

Explained above: [Big O Notation](#big-o-notation)

#### What is the difference between blocking and non-blocking operations?

**A blocking (synchronous) operation makes the program wait until it finishes before running the next line, so nothing else can happen meanwhile; a non-blocking (asynchronous) operation starts the work, lets the program continue immediately, and delivers the result later through a callback, a promise or `await`.**

Explained above: [Blocking vs Non-Blocking Operations](#blocking-vs-non-blocking-operations)

#### How would you optimize a slow JavaScript application?

**First measure to find the real bottleneck (DevTools Performance panel, Lighthouse, the Network tab), then fix the biggest cause: reduce and split the JavaScript that is loaded, avoid unnecessary work on the main thread, fix inefficient algorithms and DOM updates, and cache results.**

Explained above: [Optimizing a Slow JavaScript Application](#optimizing-a-slow-javascript-application)

## References {#references}

- [Debounce](https://developer.mozilla.org/en-US/docs/Glossary/Debounce) and [Throttle](https://developer.mozilla.org/en-US/docs/Glossary/Throttle) — MDN Web Docs, accessed 2026-11-23
- [Analyze runtime performance](https://developer.chrome.com/docs/devtools/performance) — Chrome DevTools documentation, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
