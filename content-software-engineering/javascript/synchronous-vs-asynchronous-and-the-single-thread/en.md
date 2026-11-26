---
description: JavaScript notes on Synchronous vs Asynchronous and the Single Thread: Synchronous vs Asynchronous Code, Single Thread, Non-Blocking.
updated: 2026-11-24
layout: concepts
---

### Synchronous vs Asynchronous Code {#synchronous-vs-asynchronous-code}

**In synchronous programming, each statement runs only after the previous one has finished, so a slow task blocks everything after it; in asynchronous programming, a slow task (a timer, a network request, reading a file) is started and the program continues immediately, and the result is handled later by a callback, a promise or `await`.**

```js tab
console.log("1. order received");
const start = Date.now();
while (Date.now() - start < 200) {} // synchronous: blocks everything for 200 ms
console.log("2. after blocking work");
// asynchronous: does not block
setTimeout(() => {
  console.log("4. async result ready");
}, 100);
console.log("3. script continues immediately");
```

```text tab=Output
1. order received
2. after blocking work
3. script continues immediately
4. async result ready
```

### Single Thread, Non-Blocking {#single-thread-non-blocking}

**Yes: JavaScript runs your code on a single main thread with one call stack, so it executes one piece of code at a time; it still handles many asynchronous tasks at once because the slow work is done by the runtime (the browser's Web APIs or Node.js's libuv), and the event loop later puts the callbacks back on the single thread.**

1. Your code calls an asynchronous API, such as `setTimeout` or `fetch`.
2. The **runtime** (browser or Node.js) does the waiting or the network work **outside** the JavaScript thread, using its own threads.
3. Your code continues; the call stack keeps running other code.
4. When the work is finished, the runtime puts the callback in a **queue**.
5. The **event loop** moves the callback onto the call stack when the stack is empty, and it runs.

So JavaScript is **single-threaded but non-blocking**: concurrency comes from the runtime and the event loop, not from running your code in parallel. For real parallel computation (heavy CPU work), use **Web Workers** in the browser or **worker threads** in Node.js.

## Interview Questions {#interview-questions}

#### What is the difference between synchronous and asynchronous programming?

**In synchronous programming, each statement runs only after the previous one has finished, so a slow task blocks everything after it; in asynchronous programming, a slow task (a timer, a network request, reading a file) is started and the program continues immediately, and the result is handled later by a callback, a promise or `await`.**

Explained above: [Synchronous vs Asynchronous Code](#synchronous-vs-asynchronous-code)

#### Is JavaScript single-threaded? How does it handle asynchronous work?

**Yes: JavaScript runs your code on a single main thread with one call stack, so it executes one piece of code at a time; it still handles many asynchronous tasks at once because the slow work is done by the runtime (the browser's Web APIs or Node.js's libuv), and the event loop later puts the callbacks back on the single thread.**

Explained above: [Single Thread, Non-Blocking](#single-thread-non-blocking)

## References {#references}

- [The event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop) — MDN Web Docs (stack, heap, queue, run-to-completion), accessed 2026-11-23
- [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) and [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) — MDN Web Docs, accessed 2026-11-23
- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout) — MDN Web Docs (delays longer than specified, nested-timer clamping), accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (event-loop coding exercises), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
