---
description: JavaScript notes on Callbacks and Promises: Callback Hell, Promises and Their States, Promise Chaining, Promise.all, allSettled, race and any, Promise Errors and Unhandled Rejections.
updated: 2026-11-24
layout: concepts
---

### Callback Hell {#callback-hell}

**Callback hell (the "pyramid of doom")** is code with many nested callbacks, where each asynchronous step must be written inside the callback of the previous one; it becomes hard to read, error handling has to be repeated at every level, and it is hard to run steps in parallel. It is avoided with promises and `async`/`await`.

```js tab
// Simulated async steps with callbacks (Node.js style: error first)
const getUser = (id, cb) =>
  setTimeout(() => {
    cb(null, { id, name: "Rahim" });
  }, 10);
const getOrders = (user, cb) =>
  setTimeout(() => {
    cb(null, [{ id: 7, total: 500 }]);
  }, 10);
const getInvoice = (order, cb) =>
  setTimeout(() => {
    cb(null, `Invoice for order ${order.id}`);
  }, 10);

getUser(1, (err, user) => {
  if (err) return console.error(err);
  getOrders(user, (err, orders) => {
    if (err) return console.error(err);
    getInvoice(orders[0], (err, invoice) => {
      if (err) return console.error(err);
      console.log("callbacks:", invoice); // three levels deep: the pyramid of doom
    });
  });
});
```

```text tab=Output
callbacks: Invoice for order 7
```

**Problems:** deep nesting, repeated `if (err)` checks, no way to `return` a value to the outer code, and **inversion of control** (you trust another function to call your callback exactly once).

**How to avoid it:** return promises and chain them (or use [`async`/`await`](/software-engineering/javascript/async-and-await)); give callbacks names instead of nesting anonymous functions; and handle errors in one place.

### Promises and Their States {#promises-and-their-states}

**A promise** is an object that represents the eventual result of an asynchronous operation; it is in one of three states — **pending** (not finished yet), **fulfilled** (finished with a value) or **rejected** (failed with a reason) — and once it is fulfilled or rejected (**settled**) its state never changes again.

```js tab
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Rahim" }); // fulfilled
      } else {
        reject(new Error("Invalid user id")); // rejected
      }
    }, 50);
  });
}
const p = fetchUser(1);
console.log(p); // still pending
p.then((user) => {
  console.log("fulfilled:", user.name);
});
fetchUser(-1)
  .then((user) => {
    console.log("never runs", user);
  })
  .catch((err) => {
    console.log("rejected:", err.message);
  })
  .finally(() => {
    console.log("finally: hide the loading spinner");
  });
```

```text tab=Output
Promise { <pending> }
fulfilled: Rahim
rejected: Invalid user id
finally: hide the loading spinner
```

1. `new Promise((resolve, reject) => …)` — the **executor** function runs immediately; it calls `resolve(value)` on success or `reject(error)` on failure.
2. `.then(onFulfilled)` runs when the promise is fulfilled; `.catch(onRejected)` runs when it is rejected; `.finally(fn)` runs in both cases (for clean-up such as hiding a spinner).
3. A promise can be settled **only once**; later calls to `resolve` or `reject` are ignored.
4. Always reject with an `Error` object, so that a stack trace is available.

### Promise Chaining {#promise-chaining}

**Promise chaining** is connecting several `.then()` calls one after another, where each `then` returns a new promise that resolves to the value returned by its callback; if the callback returns a promise, the next `then` waits for it, so asynchronous steps run in sequence without nesting.

```js tab
const getUser = (id) => Promise.resolve({ id, name: "Rahim" });
const getOrders = (user) => Promise.resolve([{ id: 7, total: 500 }]);
const getInvoice = (order) => Promise.resolve(`Invoice for order ${order.id}`);

getUser(1)
  .then((user) => getOrders(user)) // return a promise: the next then waits for it
  .then((orders) => getInvoice(orders[0]))
  .then((invoice) => {
    console.log("chain:", invoice);
  })
  .catch((err) => {
    console.log("one catch handles every step:", err.message);
  });
```

```text tab=Output
chain: Invoice for order 7
```

**How errors travel through a chain:**

```js tab
Promise.resolve(2)
  .then((n) => n * 10) // return a plain value
  .then((n) => {
    throw new Error(`failed at ${n}`);
  })
  .then(() => {
    console.log("skipped");
  })
  .catch((e) => {
    console.log(e.message);
    return "recovered";
  })
  .then((v) => {
    console.log(v);
  });
```

```text tab=Output
failed at 20
recovered
```

1. An error thrown in any `then` skips the following `then` callbacks and goes to the next `catch`.
2. A `catch` that returns a value **recovers** the chain: the next `then` receives that value.
3. **Always `return`** inside `then`: forgetting `return getOrders(user)` breaks the chain, because the next `then` receives `undefined` and does not wait.

### Promise.all, allSettled, race and any {#promise-all-allsettled-race-and-any}

**All four take several promises and return one promise.** **`Promise.all`** fulfils with all the values when every promise fulfils, but rejects as soon as one rejects; **`Promise.allSettled`** waits for all of them and reports each result, success or failure; **`Promise.race`** settles with the **first** promise to settle, success or failure; **`Promise.any`** fulfils with the first **successful** promise and rejects only if all of them reject.

```js tab
const wait = (ms, value, fail = false) =>
  new Promise((res, rej) => {
    setTimeout(() => {
      fail ? rej(new Error(value)) : res(value);
    }, ms);
  });

(async () => {
  console.log("all:", await Promise.all([wait(30, "A"), wait(10, "B")]));
  try {
    await Promise.all([wait(30, "A"), wait(10, "B failed", true)]);
  } catch (e) {
    console.log("all rejects:", e.message);
  }

  const settled = await Promise.allSettled([
    wait(30, "A"),
    wait(10, "B failed", true),
  ]);
  console.log(
    "allSettled:",
    settled.map((r) => (r.status === "fulfilled" ? r.value : r.reason.message)),
  );

  console.log(
    "race:",
    await Promise.race([wait(30, "slow"), wait(10, "fast")]),
  );
  try {
    await Promise.race([wait(30, "slow"), wait(10, "fast error", true)]);
  } catch (e) {
    console.log("race rejects:", e.message);
  }

  console.log(
    "any:",
    await Promise.any([wait(10, "fast error", true), wait(30, "slow success")]),
  );
  try {
    await Promise.any([wait(10, "e1", true), wait(20, "e2", true)]);
  } catch (e) {
    console.log(
      "any rejects:",
      e.constructor.name,
      e.errors.map((x) => x.message),
    );
  }
})();
```

```text tab=Output
all: [ 'A', 'B' ]
all rejects: B failed
allSettled: [ 'A', 'B failed' ]
race: fast
race rejects: fast error
any: slow success
any rejects: AggregateError [ 'e1', 'e2' ]
```

| Method | Fulfils when | Rejects when | Result | Typical use |
| --- | --- | --- | --- | --- |
| `Promise.all` | `Promise.all` fulfils when every promise fulfils. | `Promise.all` rejects as soon as any promise rejects. | `Promise.all` gives an array of values in the input order. | `Promise.all` is used to load several required resources in parallel. |
| `Promise.allSettled` | `Promise.allSettled` always fulfils, after every promise has settled. | `Promise.allSettled` never rejects. | `Promise.allSettled` gives an array of `{ status, value }` or `{ status, reason }` objects. | `Promise.allSettled` is used for independent requests where some may fail, such as dashboard widgets. |
| `Promise.race` | `Promise.race` fulfils if the first promise to settle fulfils. | `Promise.race` rejects if the first promise to settle rejects. | `Promise.race` gives the first settled result. | `Promise.race` is used to add a timeout to a request. |
| `Promise.any` (ES2021) | `Promise.any` fulfils with the first promise that fulfils. | `Promise.any` rejects only if every promise rejects, with an `AggregateError`. | `Promise.any` gives the first successful value. | `Promise.any` is used to take the fastest of several mirrors or servers. |

**Follow-up — "Does `Promise.all` cancel the other promises when one fails?"** No. A promise cannot be cancelled; the other operations keep running and their results are ignored. To actually stop requests, pass an `AbortController` signal to `fetch`.

**A timeout with `Promise.race`:**

```js tab
function withTimeout(promise, ms) {
  const timer = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(`Timed out after ${ms} ms`));
    }, ms);
  });
  return Promise.race([promise, timer]);
}
const slowApi = new Promise((res) => {
  setTimeout(() => {
    res("data");
  }, 300);
});
withTimeout(slowApi, 100)
  .then(console.log)
  .catch((e) => {
    console.log(e.message);
  });
```

```text tab=Output
Timed out after 100 ms
```

### Promise Errors and Unhandled Rejections {#promise-errors-and-unhandled-rejections}

**Handle promise errors with `.catch()` at the end of a chain, or with `try...catch` around `await`; a rejected promise that has no handler is an unhandled rejection — browsers report it in the console (and fire an `unhandledrejection` event), and Node.js 15+ terminates the process by default.**

```js tab
process.on("unhandledRejection", (reason) => {
  console.log("unhandledRejection:", reason.message);
});
Promise.reject(new Error("nobody caught me"));
```

```text tab=Output
unhandledRejection: nobody caught me
```

**Rules:**

1. Every promise chain must end with a `.catch()` (or be awaited inside `try...catch`).
2. `return` or `await` every promise you create; a promise that is created but forgotten ("floating") can fail silently.
3. Re-throw errors you cannot handle, so that a caller can handle them.
4. Add a global handler (`window.addEventListener("unhandledrejection", …)` or `process.on("unhandledRejection", …)`) for logging — not as the main error handling.

## Interview Questions {#interview-questions}

#### What is callback hell, and how do you avoid it?

**Callback hell (the "pyramid of doom")** is code with many nested callbacks, where each asynchronous step must be written inside the callback of the previous one; it becomes hard to read, error handling has to be repeated at every level, and it is hard to run steps in parallel. It is avoided with promises and `async`/`await`.

Explained above: [Callback Hell](#callback-hell)

#### What is a promise? What are its states?

**A promise** is an object that represents the eventual result of an asynchronous operation; it is in one of three states — **pending** (not finished yet), **fulfilled** (finished with a value) or **rejected** (failed with a reason) — and once it is fulfilled or rejected (**settled**) its state never changes again.

Explained above: [Promises and Their States](#promises-and-their-states)

#### What is promise chaining?

**Promise chaining** is connecting several `.then()` calls one after another, where each `then` returns a new promise that resolves to the value returned by its callback; if the callback returns a promise, the next `then` waits for it, so asynchronous steps run in sequence without nesting.

Explained above: [Promise Chaining](#promise-chaining)

#### What is the difference between Promise.all(), Promise.allSettled(), Promise.race() and Promise.any()?

**All four take several promises and return one promise.** **`Promise.all`** fulfils with all the values when every promise fulfils, but rejects as soon as one rejects; **`Promise.allSettled`** waits for all of them and reports each result, success or failure; **`Promise.race`** settles with the **first** promise to settle, success or failure; **`Promise.any`** fulfils with the first **successful** promise and rejects only if all of them reject.

Explained above: [Promise.all, allSettled, race and any](#promise-all-allsettled-race-and-any)

#### How do you handle errors in promises? What is an unhandled rejection?

**Handle promise errors with `.catch()` at the end of a chain, or with `try...catch` around `await`; a rejected promise that has no handler is an unhandled rejection — browsers report it in the console (and fire an `unhandledrejection` event), and Node.js 15+ terminates the process by default.**

Explained above: [Promise Errors and Unhandled Rejections](#promise-errors-and-unhandled-rejections)

## References {#references}

- [Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) and [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) — MDN Web Docs, accessed 2026-11-23
- [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all), [allSettled()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled), [race()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race) and [any()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any) — MDN Web Docs, accessed 2026-11-23
- [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) and [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) — MDN Web Docs, accessed 2026-11-23
- [Process: unhandledRejection](https://nodejs.org/api/process.html#event-unhandledrejection) — Node.js documentation, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (event-loop coding exercises), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
