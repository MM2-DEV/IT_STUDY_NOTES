---
description: JavaScript notes on async and await: async and await, What await Does, async/await vs Promise Chaining, Concurrent vs Sequential Async Operations, await in forEach and map.
updated: 2026-11-24
layout: concepts
---

### async and await {#async-and-await-2}

**`async`/`await`** (ES2017) is syntax for working with promises that makes asynchronous code look and read like synchronous code: an **`async` function** always returns a promise, and inside it **`await`** pauses that function until a promise settles, then gives back the fulfilled value or throws the rejection error.

```js tab
async function getNumber() {
  return 42;
}
const result = getNumber();
console.log(result instanceof Promise, result);
result.then((v) => {
  console.log("value:", v);
});
async function fails() {
  throw new Error("boom");
}
fails().catch((e) => {
  console.log("caught:", e.message);
});
```

```text tab=Output
true Promise { 42 }
value: 42
caught: boom
```

1. Returning a value from an `async` function **fulfils** its promise with that value.
2. Throwing an error inside it **rejects** its promise.
3. `await` can be used only inside an `async` function, or at the top level of an ES module (top-level `await`, ES2022).

```js tab
const fakeFetch = (url) =>
  new Promise((res, rej) => {
    setTimeout(() => {
      url.includes("bad")
        ? rej(new Error(`404 for ${url}`))
        : res({ url, data: "ok" });
    }, 20);
  });

async function loadDashboard() {
  try {
    const user = await fakeFetch("/api/user"); // pauses this function only
    console.log("got", user.url);
    const report = await fakeFetch("/api/bad-report");
    console.log("never printed", report);
  } catch (err) {
    console.log("error handled:", err.message);
  } finally {
    console.log("loading = false");
  }
}
loadDashboard();
console.log("the main thread is not blocked");
```

```text tab=Output
the main thread is not blocked
got /api/user
error handled: 404 for /api/bad-report
loading = false
```

### What Does await Do? {#what-await-does}

**When JavaScript reaches `await`, it pauses only the current async function, returns control to the caller so other code keeps running, and schedules the rest of the function as a microtask that runs when the awaited promise settles; it does not block the thread.**

1. The expression after `await` is evaluated; a value that is not a promise is wrapped in a resolved promise.
2. The async function is **suspended** at that point, and its caller continues (this is why `4` printed before `2` in [Order of Code After await](/software-engineering/javascript/event-loop-call-stack-and-queues#order-of-code-after-await)).
3. When the promise **fulfils**, the rest of the function is queued as a **microtask** and resumes with the value.
4. When the promise **rejects**, `await` **throws** the error at that line, so it can be caught with `try...catch`.

### async/await vs Promise Chaining {#async-await-vs-promise-chaining}

**Both work with the same promises; `async`/`await` is syntax on top of them.** Promise chaining uses `.then()` and `.catch()` callbacks, while `async`/`await` writes the same steps as ordinary sequential statements with `try...catch`, which is easier to read, debug and combine with loops and conditions.

| Basis | Promise chaining | `async` / `await` |
| --- | --- | --- |
| Syntax | Promise chaining uses `.then()`, `.catch()` and `.finally()` callbacks. | `async`/`await` uses ordinary statements with `await`. |
| Error handling | Promise chaining handles errors with `.catch()`. | `async`/`await` handles errors with `try...catch`, like synchronous code. |
| Readability | Long chains with branches and loops become hard to read. | `async`/`await` reads from top to bottom, like synchronous code. |
| Loops | Running promises in a loop sequentially needs `reduce` or recursion. | A `for...of` loop with `await` runs the steps one by one. |

### Concurrent vs Sequential Async Operations {#concurrent-vs-sequential-async-operations}

**To run independent operations concurrently, start them all first and wait for them together with `Promise.all` (or `allSettled`); to run them sequentially — when each step needs the previous result — `await` them one after another, for example in a `for...of` loop.**

```js tab
const delay = (ms, v) =>
  new Promise((res) => {
    setTimeout(() => {
      res(v);
    }, ms);
  });
async function sequential() {
  const t = Date.now();
  const a = await delay(200, "users"); // waits 200 ms
  const b = await delay(200, "orders"); // then another 200 ms
  return `${a} + ${b} in ~${Math.round((Date.now() - t) / 100) * 100} ms (sequential)`;
}
async function parallel() {
  const t = Date.now();
  const [a, b] = await Promise.all([delay(200, "users"), delay(200, "orders")]); // both start now
  return `${a} + ${b} in ~${Math.round((Date.now() - t) / 100) * 100} ms (parallel)`;
}
(async () => {
  console.log(await sequential());
  console.log(await parallel());
})();
```

```text tab=Output
users + orders in ~400 ms (sequential)
users + orders in ~200 ms (parallel)
```

**A common performance bug** is awaiting independent requests one by one: the page then waits for the **sum** of the request times instead of the **longest** one. Use sequential `await` only when a step depends on the previous result (for example, get the user, then that user's orders), or when you must limit the load on a server (process in batches, or use a concurrency limiter — see [Concurrency Limiter](/software-engineering/javascript/implement-a-utility#concurrency-limiter)).

### await in forEach and map {#await-in-foreach-and-map}

**`forEach` does not wait for promises: it calls the async callback for every item and immediately continues, ignoring the promises the callbacks return, so the code after `forEach` runs before any item finishes; `map` with an async callback returns an array of promises, which must be awaited with `Promise.all`.**

```js tab
const delay = (ms, v) =>
  new Promise((res) => {
    setTimeout(() => {
      res(v);
    }, ms);
  });
const ids = [3, 1, 2];
async function withForEach() {
  ids.forEach(async (id) => {
    await delay(id * 10);
    console.log("forEach item", id);
  });
  console.log("forEach finished?"); // runs before any item
}
async function withForOf() {
  for (const id of ids) {
    await delay(id * 10);
    console.log("for...of item", id); // one by one, in order
  }
  console.log("for...of finished");
}
(async () => {
  await withForEach();
  await delay(50);
  await withForOf();
  const results = ids.map(async (id) => id * 2);
  console.log(results);
  console.log(await Promise.all(results));
})();
```

```text tab=Output
forEach finished?
forEach item 1
forEach item 2
forEach item 3
for...of item 3
for...of item 1
for...of item 2
for...of finished
[ Promise { 6 }, Promise { 2 }, Promise { 4 } ]
[ 6, 2, 4 ]
```

1. With `forEach`, the items finish in order of their delays (1, 2, 3), not in array order, and "finished" prints first.
2. **Sequential:** use `for...of` with `await`.
3. **Parallel:** use `await Promise.all(items.map(async (item) => …))`.

## Interview Questions {#interview-questions}

#### What is async/await?

**`async`/`await`** (ES2017) is syntax for working with promises that makes asynchronous code look and read like synchronous code: an **`async` function** always returns a promise, and inside it **`await`** pauses that function until a promise settles, then gives back the fulfilled value or throws the rejection error.

Explained above: [async and await](#async-and-await-2)

#### What happens when you use await?

**When JavaScript reaches `await`, it pauses only the current async function, returns control to the caller so other code keeps running, and schedules the rest of the function as a microtask that runs when the awaited promise settles; it does not block the thread.**

Explained above: [What Does await Do?](#what-await-does)

#### What is the difference between async/await and promise chaining?

**Both work with the same promises; `async`/`await` is syntax on top of them.** Promise chaining uses `.then()` and `.catch()` callbacks, while `async`/`await` writes the same steps as ordinary sequential statements with `try...catch`, which is easier to read, debug and combine with loops and conditions.

Explained above: [async/await vs Promise Chaining](#async-await-vs-promise-chaining)

#### How do you run several asynchronous operations concurrently or sequentially?

**To run independent operations concurrently, start them all first and wait for them together with `Promise.all` (or `allSettled`); to run them sequentially — when each step needs the previous result — `await` them one after another, for example in a `for...of` loop.**

Explained above: [Concurrent vs Sequential Async Operations](#concurrent-vs-sequential-async-operations)

#### Why does await not work inside forEach? What does map with an async callback return?

**`forEach` does not wait for promises: it calls the async callback for every item and immediately continues, ignoring the promises the callbacks return, so the code after `forEach` runs before any item finishes; `map` with an async callback returns an array of promises, which must be awaited with `Promise.all`.**

Explained above: [await in forEach and map](#await-in-foreach-and-map)

## References {#references}

- [Using microtasks in JavaScript with queueMicrotask()](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) — MDN Web Docs (tasks vs microtasks), accessed 2026-11-23
- [Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) and [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) — MDN Web Docs, accessed 2026-11-23
- [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) and [allSettled()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled) — MDN Web Docs, accessed 2026-11-23
- [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) and [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) — MDN Web Docs, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (event-loop coding exercises), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
