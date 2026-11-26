---
description: JavaScript notes on Event Loop, Call Stack and Queues: The Event Loop, Microtasks vs Macrotasks, Order of setTimeout(fn, 0) Between Two Logs, Order of a Timeout and a Promise, Order of Code After await, A Full Event-Loop Ordering Example, setTimeout, setImmediate and process.nextTick (Node.js).
updated: 2026-11-24
layout: concepts
---

### The Event Loop {#the-event-loop}

**The event loop** is the mechanism that lets single-threaded JavaScript run asynchronous code: it continuously checks whether the call stack is empty, and when it is, it first runs **all** waiting microtasks and then takes the **next task** from the task queue and pushes its callback onto the call stack.

![The call stack hands async work to the Web APIs; finished promises go to the microtask queue and finished timers and events go to the task queue; when the stack is empty the event loop runs all microtasks, then one task](/diagrams/software-engineering/js-event-loop.svg)

**One turn of the event loop:**

1. Run the current script (synchronous code) until the call stack is empty.
2. Run **every** microtask in the microtask queue — including microtasks added while running them — until the queue is empty.
3. (In a browser) update the rendering if needed.
4. Take **one** task from the task queue and run it.
5. Go back to step 2.

**The parts:**

1. **Call stack:** where functions run, one frame at a time (last in, first out).
2. **Heap:** the memory area where objects are stored.
3. **Web APIs / Node.js APIs:** do the asynchronous work outside the thread.
4. **Task (macrotask) queue:** callbacks of `setTimeout`, `setInterval`, DOM events, I/O and messages.
5. **Microtask queue:** promise callbacks (`then`, `catch`, `finally`), the code after `await`, `queueMicrotask` and `MutationObserver`.

### Microtasks vs Macrotasks {#microtasks-vs-macrotasks}

**Microtasks** (promise callbacks, code after `await`, `queueMicrotask`) are high-priority callbacks that run as soon as the current code finishes, and the whole microtask queue is emptied before anything else; **macrotasks** (tasks: `setTimeout`, `setInterval`, events, I/O) run one per event-loop turn, only after all microtasks are done.

| Basis | Microtask | Macrotask (task) |
| --- | --- | --- |
| Sources | Microtasks come from `Promise.then/catch/finally`, `await`, `queueMicrotask` and `MutationObserver`. | Macrotasks come from `setTimeout`, `setInterval`, DOM events, network and I/O callbacks, and `MessageChannel`. |
| When they run | Microtasks run right after the current synchronous code, before the next task. | A macrotask runs only when the stack is empty and the microtask queue is empty. |
| How many per turn | All microtasks are run, including new ones added meanwhile. | Only one macrotask is run per event-loop turn. |

**Rule to remember for every output question:** *synchronous code first → then all microtasks → then one macrotask (→ microtasks again …)*.

### Order of setTimeout(fn, 0) Between Two Logs {#order-of-settimeout-fn-0-between-two-logs}

**The output is `A`, `C`, `B`:** both `console.log` calls are synchronous and run first; the timer callback goes to the task queue and runs only after the script has finished.

```js tab
console.log("A");
setTimeout(() => {
  console.log("B");
}, 0);
console.log("C");
```

```text tab=Output
A
C
B
```

### Order of a Timeout and a Promise {#order-of-a-timeout-and-a-promise}

**The output is `Start`, `End`, `Promise`, `Timeout`:** synchronous code runs first; then the microtask queue (the promise) is emptied; only then does the event loop take the timer callback from the task queue.

```js tab
console.log("Start");
setTimeout(() => {
  console.log("Timeout");
}, 0);
Promise.resolve().then(() => {
  console.log("Promise");
});
console.log("End");
```

```text tab=Output
Start
End
Promise
Timeout
```

1. `Start` — synchronous.
2. `setTimeout` — the callback goes to the **task** queue.
3. `then` — the callback goes to the **microtask** queue.
4. `End` — synchronous; the stack is now empty.
5. Microtasks run: `Promise`.
6. The next task runs: `Timeout`.

### Order of Code After await {#order-of-code-after-await}

**The output is `3`, `1`, `4`, `2`:** an async function runs synchronously until its first `await`; `await` pauses the function and schedules the rest of it as a microtask, so the code after the call (`4`) runs before the code after `await` (`2`).

```js tab
async function test() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}
console.log("3");
test();
console.log("4");
```

```text tab=Output
3
1
4
2
```

### A Full Event-Loop Ordering Example {#a-full-event-loop-ordering-example}

**Apply the rule step by step: all synchronous logs first; then the microtasks in the order they were queued (including new ones queued meanwhile); then the timers in the order they were queued.**

```js tab
console.log("1");
setTimeout(() => {
  console.log("2: timeout");
}, 0);
Promise.resolve()
  .then(() => {
    console.log("3: then 1");
    setTimeout(() => {
      console.log("4: timeout inside then");
    }, 0);
  })
  .then(() => {
    console.log("5: then 2");
  });
queueMicrotask(() => {
  console.log("6: queueMicrotask");
});
(async () => {
  console.log("7: async start");
  await null;
  console.log("8: after await");
})();
console.log("9: end");
```

```text tab=Output
1
7: async start
9: end
3: then 1
6: queueMicrotask
8: after await
5: then 2
2: timeout
4: timeout inside then
```

1. **Synchronous:** `1`, `7` (an async function runs synchronously until `await`), `9`.
2. **Microtask queue at that moment:** `then 1`, `queueMicrotask`, `after await` — they run in that order.
3. Running `then 1` queues `then 2` (a new microtask, run in the same round) and a new timer.
4. **Tasks:** the first timer `2`, then the timer created inside `then 1`, `4`.

### setTimeout, setImmediate and process.nextTick (Node.js) {#settimeout-setimmediate-and-process-nexttick-node-js}

**In Node.js, `process.nextTick` callbacks run first — right after the current operation, even before promise microtasks; `setTimeout(fn, 0)` runs in the timers phase of the next loop iteration; and `setImmediate` runs in the check phase, right after I/O.** `setImmediate` and `process.nextTick` do not exist in browsers.

```js tab
setTimeout(() => {
  console.log("setTimeout");
}, 0);
setImmediate(() => {
  console.log("setImmediate");
});
Promise.resolve().then(() => {
  console.log("promise");
});
process.nextTick(() => {
  console.log("nextTick");
});
console.log("sync");
```

```text tab="Output (one run)"
sync
nextTick
promise
setTimeout
setImmediate
```

| API | When it runs | Note |
| --- | --- | --- |
| `process.nextTick(fn)` | `nextTick` runs immediately after the current operation, before promise callbacks. | Recursive `nextTick` calls can starve I/O. |
| `Promise.then(fn)` / `queueMicrotask(fn)` | Promise callbacks run in the microtask queue, after `nextTick` callbacks. | Promise callbacks behave the same as in browsers. |
| `setImmediate(fn)` | `setImmediate` runs in the check phase, after the poll (I/O) phase. | Inside an I/O callback, `setImmediate` always runs before `setTimeout(fn, 0)`. |

**Caution:** in the main module (as above), the order of `setTimeout(fn, 0)` and `setImmediate` is **not guaranteed** — the Node.js documentation says it depends on process performance; only inside an I/O callback is `setImmediate` always first.

## Interview Questions {#interview-questions}

#### What is the event loop?

**The event loop** is the mechanism that lets single-threaded JavaScript run asynchronous code: it continuously checks whether the call stack is empty, and when it is, it first runs **all** waiting microtasks and then takes the **next task** from the task queue and pushes its callback onto the call stack.

Explained above: [The Event Loop](#the-event-loop)

#### What is the difference between microtasks and macrotasks?

**Microtasks** (promise callbacks, code after `await`, `queueMicrotask`) are high-priority callbacks that run as soon as the current code finishes, and the whole microtask queue is emptied before anything else; **macrotasks** (tasks: `setTimeout`, `setInterval`, events, I/O) run one per event-loop turn, only after all microtasks are done.

Explained above: [Microtasks vs Macrotasks](#microtasks-vs-macrotasks)

#### What is the output of setTimeout(…, 0) between two logs?

**The output is `A`, `C`, `B`:** both `console.log` calls are synchronous and run first; the timer callback goes to the task queue and runs only after the script has finished.

Explained above: [Order of setTimeout(fn, 0) Between Two Logs](#order-of-settimeout-fn-0-between-two-logs)

#### What is the output when a timeout and a promise are used together?

**The output is `Start`, `End`, `Promise`, `Timeout`:** synchronous code runs first; then the microtask queue (the promise) is emptied; only then does the event loop take the timer callback from the task queue.

Explained above: [Order of a Timeout and a Promise](#order-of-a-timeout-and-a-promise)

#### What is the output of code after await inside an async function?

**The output is `3`, `1`, `4`, `2`:** an async function runs synchronously until its first `await`; `await` pauses the function and schedules the rest of it as a microtask, so the code after the call (`4`) runs before the code after `await` (`2`).

Explained above: [Order of Code After await](#order-of-code-after-await)

#### A harder event-loop question: what is the order?

**Apply the rule step by step: all synchronous logs first; then the microtasks in the order they were queued (including new ones queued meanwhile); then the timers in the order they were queued.**

Explained above: [A Full Event-Loop Ordering Example](#a-full-event-loop-ordering-example)

#### What is the difference between setTimeout, setImmediate and process.nextTick in Node.js?

**In Node.js, `process.nextTick` callbacks run first — right after the current operation, even before promise microtasks; `setTimeout(fn, 0)` runs in the timers phase of the next loop iteration; and `setImmediate` runs in the check phase, right after I/O.** `setImmediate` and `process.nextTick` do not exist in browsers.

Explained above: [setTimeout, setImmediate and process.nextTick (Node.js)](#settimeout-setimmediate-and-process-nexttick-node-js)

## References {#references}

- [The event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop) — MDN Web Docs (stack, heap, queue, run-to-completion), accessed 2026-11-23
- [Using microtasks in JavaScript with queueMicrotask()](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) — MDN Web Docs (tasks vs microtasks), accessed 2026-11-23
- [Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) and [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) — MDN Web Docs, accessed 2026-11-23
- [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) and [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) — MDN Web Docs, accessed 2026-11-23
- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout) — MDN Web Docs (delays longer than specified, nested-timer clamping), accessed 2026-11-23
- [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) — Node.js documentation (phases, `setImmediate` vs `setTimeout`, `process.nextTick`), accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (event-loop coding exercises), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
