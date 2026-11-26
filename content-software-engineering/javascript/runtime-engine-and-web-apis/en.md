---
description: JavaScript notes on Runtime, Engine and Web APIs: Engine vs Runtime, Web APIs, How setTimeout Works (and setTimeout(fn, 0)).
updated: 2026-11-24
layout: concepts
---

### Engine vs Runtime {#engine-vs-runtime}

**The JavaScript engine** (such as V8) parses and executes JavaScript code — it provides the call stack, the heap and the language itself; **the JavaScript runtime** (such as a browser or Node.js) is the full environment around the engine, adding the APIs, queues and event loop that let JavaScript do real work such as timers, network requests, the DOM and file access.

**V8** is Google's open-source JavaScript and WebAssembly engine, written in C++; it is used by Chrome and Node.js. It compiles JavaScript with a JIT pipeline (see [Compiled or Interpreted: JIT Compilation](/software-engineering/javascript/what-javascript-is-and-how-it-runs#compiled-or-interpreted-jit-compilation)) and speeds up property access with **hidden classes** and **inline caches** — which is why objects created with the same shape (the same properties in the same order) run faster.

### Web APIs {#web-apis}

**Web APIs are features provided by the browser, not by the JavaScript language, that JavaScript can call — such as `setTimeout`, `fetch`, DOM events, `localStorage` and geolocation; asynchronous Web APIs do their work outside the JavaScript thread and, when finished, queue a callback for the event loop.**

Without Web APIs, JavaScript could only calculate; it could not wait for a timer, talk to a server or react to a click. In Node.js, the same role is played by Node's APIs (`fs`, `http`, timers), implemented with the **libuv** library.

### How Does setTimeout Work (and setTimeout(fn, 0))? {#how-settimeout-works-and-settimeout-fn-0}

**`setTimeout(fn, delay)` does not run `fn` itself: it hands the timer to the runtime and returns at once.** When the delay has passed, the runtime puts `fn` in the **task queue**, and the event loop runs it only after the current code has finished and all microtasks have run — so even `setTimeout(fn, 0)` does not run immediately, and the delay is a **minimum**, not a guarantee.

```js tab
const start = Date.now();

setTimeout(() => {
  const waited = Date.now() - start;
  console.log("timer callback ran after at least 500 ms:", waited >= 500);
}, 100);

// Keep the main thread busy for 500 ms
while (Date.now() - start < 500) {
  // busy: nothing else can run
}

console.log("busy loop finished");
```

```text tab=Output
busy loop finished
timer callback ran after at least 500 ms: true
```

The timer was set for 100 ms, but the callback could not run until the busy loop released the call stack, so it ran only after at least 500 ms.

**Uses of `setTimeout(fn, 0)`:** to let the browser update the screen before continuing, or to run something after the current code. Browsers also clamp nested timers to at least about 4 ms.

## Interview Questions {#interview-questions}

#### What is the difference between a JavaScript engine and a JavaScript runtime?

**The JavaScript engine** (such as V8) parses and executes JavaScript code — it provides the call stack, the heap and the language itself; **the JavaScript runtime** (such as a browser or Node.js) is the full environment around the engine, adding the APIs, queues and event loop that let JavaScript do real work such as timers, network requests, the DOM and file access.

Explained above: [Engine vs Runtime](#engine-vs-runtime)

#### What is the role of Web APIs in the browser?

**Web APIs are features provided by the browser, not by the JavaScript language, that JavaScript can call — such as `setTimeout`, `fetch`, DOM events, `localStorage` and geolocation; asynchronous Web APIs do their work outside the JavaScript thread and, when finished, queue a callback for the event loop.**

Explained above: [Web APIs](#web-apis)

#### How does setTimeout() work internally? Does setTimeout(fn, 0) run immediately?

**No: `setTimeout(fn, 0)` does not run immediately.** `setTimeout` hands the timer to the runtime; when the delay has passed, the runtime puts `fn` in the **task queue**, and the event loop runs it only after the current code has finished and all microtasks have run. The delay is therefore a **minimum**, not a guarantee.

Explained above: [How Does setTimeout Work (and setTimeout(fn, 0))?](#how-settimeout-works-and-settimeout-fn-0)

## References {#references}

- [The event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop) — MDN Web Docs (stack, heap, queue, run-to-completion), accessed 2026-11-23
- [Using microtasks in JavaScript with queueMicrotask()](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) — MDN Web Docs (tasks vs microtasks), accessed 2026-11-23
- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout) — MDN Web Docs (delays longer than specified, nested-timer clamping), accessed 2026-11-23
- [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) — Node.js documentation (phases, `setImmediate` vs `setTimeout`, `process.nextTick`), accessed 2026-11-23
- [V8 JavaScript engine](https://v8.dev/) — V8 documentation, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (event-loop coding exercises), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
