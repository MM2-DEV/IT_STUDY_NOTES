---
description: JavaScript notes on Implement a Utility: debounce, throttle, memoize and curry, Your Own map, filter and reduce, Implementing Promise.all, Deep Clone, Concurrency Limiter, deepEqual, Event Emitter.
updated: 2026-11-24
layout: concepts
---

### debounce, throttle, memoize and curry {#debounce-throttle-memoize-and-curry}

**These four are built with closures: `debounce` keeps a timer and restarts it on every call; `throttle` keeps the time of the last run and skips calls inside the interval; `memoize` keeps a cache keyed by the arguments; `curry` keeps the arguments collected so far until there are enough.**

The tested implementations, with their output and explanation, are on the pages where each concept is explained:

1. **`debounce` and `throttle`:** [Debouncing, Throttling and Optimization Techniques](/software-engineering/javascript/debouncing-throttling-and-optimization-techniques).
2. **`memoize`:** the same page, and the closure version on [Practical Uses of Closures](/software-engineering/javascript/closures-and-iife#practical-uses-of-closures).
3. **`curry`:** [Currying](/software-engineering/javascript/pure-functions-and-functional-techniques#currying).

In the interview, write them from memory, then mention the details: `fn.apply(this, args)` to keep `this` and the arguments, clearing the timer, and limiting the cache size.

### Your Own map, filter and reduce {#your-own-map-filter-and-reduce}

**Add methods to `Array.prototype` that loop over `this` with an index, call the callback with `(element, index, array)`, and build the result: `map` stores each return value, `filter` keeps elements whose callback returns true, and `reduce` carries an accumulator — using the first element when no initial value is given.**

```js tab
Array.prototype.myMap = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) result[i] = callback.call(thisArg, this[i], i, this); // skip holes like map does
  }
  return result;
};
Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
Array.prototype.myReduce = function (callback, initialValue) {
  let i = 0,
    acc;
  if (arguments.length >= 2) acc = initialValue;
  else {
    while (i < this.length && !(i in this)) i++;
    if (i >= this.length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[i++]; // the first element is the start value
  }
  for (; i < this.length; i++) {
    if (i in this) acc = callback(acc, this[i], i, this);
  }
  return acc;
};
const nums = [1, 2, 3, 4];
console.log(
  nums.myMap((n) => n * 10),
  nums.myFilter((n) => n % 2 === 0),
);
console.log(
  nums.myReduce((a, b) => a + b),
  nums.myReduce((a, b) => a + b, 100),
);
try {
  [].myReduce((a, b) => a + b);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
```

```text tab=Output
[ 10, 20, 30, 40 ] [ 2, 4 ]
10 110
TypeError: Reduce of empty array with no initial value
```

**Points interviewers look for:** using a regular `function` (not an arrow function) so that `this` is the array; passing `index` and `array` to the callback; supporting `thisArg`; `reduce` with and **without** an initial value (`arguments.length` distinguishes "not given" from `undefined`); and the `TypeError` for an empty array. Using `i in this` skips holes in sparse arrays, as the built-ins do. All three are O(n).

### Implementing Promise.all {#implementing-promise-all}

**Return a new promise; for each input, wrap it in `Promise.resolve` and store its value at the same index when it fulfils, counting how many are still pending; resolve with the results array when the count reaches zero, and reject immediately when any input rejects. An empty input resolves at once with `[]`.**

```js tab
function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const results = new Array(items.length);
    let remaining = items.length;
    if (remaining === 0) return resolve(results);
    items.forEach((item, index) => {
      Promise.resolve(item) // also accepts plain values
        .then((value) => {
          results[index] = value; // keep the input order
          if (--remaining === 0) resolve(results);
        })
        .catch(reject); // the first rejection wins
    });
  });
}
const delay = (ms, v, fail) =>
  new Promise((res, rej) => {
    setTimeout(() => {
      fail ? rej(new Error(v)) : res(v);
    }, ms);
  });
promiseAll([delay(30, "A"), delay(10, "B"), 42]).then((r) => {
  console.log("resolved:", r);
});
promiseAll([delay(30, "A"), delay(10, "B failed", true)]).catch((e) => {
  console.log("rejected:", e.message);
});
promiseAll([]).then((r) => {
  console.log("empty:", r);
});
```

```text tab=Output
empty: []
rejected: B failed
resolved: [ 'A', 'B', 42 ]
```

**Common mistakes:** pushing results in completion order instead of storing them by **index** ("B" finished first but is second in the result); counting with `results.length` (it is preset, so it is wrong); and forgetting non-promise values and the empty array. **Follow-up:** implement `Promise.allSettled` — never reject, and store `{ status, value }` or `{ status, reason }` for each item.

### Deep Clone {#deep-clone}

**Recursively copy every level: return primitives as they are, create a new array or object for each object, and copy each property by calling the function again; handle special objects (`Date`, `Map`, `Set`) and circular references with a `WeakMap` of already-copied objects. In real code, use `structuredClone`.**

```js tab
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") return value; // primitives and functions
  if (seen.has(value)) return seen.get(value); // circular reference
  if (value instanceof Date) return new Date(value);
  if (value instanceof Map) {
    const m = new Map();
    seen.set(value, m);
    value.forEach((v, k) => {
      m.set(deepClone(k, seen), deepClone(v, seen));
    });
    return m;
  }
  if (value instanceof Set) {
    const s = new Set();
    seen.set(value, s);
    value.forEach((v) => {
      s.add(deepClone(v, seen));
    });
    return s;
  }
  const copy = Array.isArray(value)
    ? []
    : Object.create(Object.getPrototypeOf(value));
  seen.set(value, copy);
  for (const key of Reflect.ownKeys(value)) {
    copy[key] = deepClone(value[key], seen);
  }
  return copy;
}
const original = {
  name: "Rahim",
  tags: ["a"],
  joined: new Date("2026-01-15"),
  meta: new Map([["k", { v: 1 }]]),
};
original.self = original; // a circular reference
const copy = deepClone(original);
copy.tags.push("b");
copy.meta.get("k").v = 99;
console.log(
  original.tags,
  original.meta.get("k").v,
  copy.self === copy,
  copy.joined instanceof Date,
);
```

```text tab=Output
[ 'a' ] 1 true true
```

The original is unchanged after changing the copy, the circular `self` reference points to the copy, and the `Date` is still a `Date`. **Complexity:** O(n) in the number of values. `JSON.parse(JSON.stringify(x))` is not a correct answer for this question: it loses `Date`, `Map`, `Set` and `undefined`, and fails on circular references.

### Concurrency Limiter {#concurrency-limiter}

**Start at most `limit` "workers"; each worker repeatedly takes the next task index from a shared counter, awaits that task and stores its result at the same index, until no tasks are left; `Promise.all` waits for all the workers. This runs many async tasks without overloading a server.**

```js tab
// Run async tasks with at most `limit` running at the same time
async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const index = next++; // take the next task (safe: single-threaded)
      results[index] = await tasks[index]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, tasks.length) }, worker),
  );
  return results;
}
let running = 0,
  maxRunning = 0;
const makeTask = (id, ms) => async () => {
  running++;
  maxRunning = Math.max(maxRunning, running);
  await new Promise((r) => setTimeout(r, ms));
  running--;
  return `task ${id}`;
};
const tasks = [
  makeTask(1, 50),
  makeTask(2, 10),
  makeTask(3, 30),
  makeTask(4, 20),
  makeTask(5, 10),
];
runWithLimit(tasks, 2).then((r) => {
  console.log(r, "| max running at once:", maxRunning);
});
```

```text tab=Output
[ 'task 1', 'task 2', 'task 3', 'task 4', 'task 5' ] | max running at once: 2
```

1. The tasks are **functions** that return promises, not promises — a promise starts running as soon as it is created, so passing promises could not limit anything.
2. `next++` is safe without locks because JavaScript runs one piece of code at a time.
3. Results are stored **by index**, so they are in input order even though tasks finish in a different order.
4. **Uses:** uploading many files, calling a rate-limited API, or processing a queue. (Add error handling with `try...catch` per task if one failure must not stop the others.)

### deepEqual {#deepequal}

**Two values are deeply equal when they are the same primitive, or when both are objects of the same kind with the same set of keys and every value is deeply equal; check identity first, then types, then key counts, then recurse into each key.**

```js tab
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== "object" ||
    typeof b !== "object" ||
    a === null ||
    b === null
  ) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a),
    keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(
    (key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]),
  );
}
console.log(deepEqual({ a: 1, b: { c: [1, 2] } }, { b: { c: [1, 2] }, a: 1 }));
console.log(
  deepEqual({ a: 1 }, { a: "1" }),
  deepEqual([1, 2], { 0: 1, 1: 2 }),
  deepEqual(NaN, NaN),
);
```

```text tab=Output
true
false false true
```

The key order does not matter, `1` and `"1"` are different, an array is not equal to an array-like object, and `Object.is` makes `NaN` equal to `NaN`. **Complexity:** O(n) in the total number of values. A complete version also handles `Date`, `Map`, `Set` and circular references.

### Event Emitter {#event-emitter}

**Keep a `Map` from each event name to a set of listener functions: `on` adds a listener (and returns a function that removes it), `off` removes it, `once` wraps the listener so that it removes itself after the first call, and `emit` calls every listener of the event with the given arguments.**

```js tab
class EventEmitter {
  #listeners = new Map();
  on(event, fn) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(fn);
    return () => this.off(event, fn); // return an unsubscribe function
  }
  off(event, fn) {
    this.#listeners.get(event)?.delete(fn);
  }
  once(event, fn) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      fn(...args);
    };
    return this.on(event, wrapper);
  }
  emit(event, ...args) {
    for (const fn of [...(this.#listeners.get(event) ?? [])]) fn(...args);
  }
}
const bus = new EventEmitter();
const unsubscribe = bus.on("order", (id) => {
  console.log("email for order", id);
});
bus.once("order", (id) => {
  console.log("first order only:", id);
});
bus.emit("order", 1);
bus.emit("order", 2);
unsubscribe();
bus.emit("order", 3);
console.log("done");
```

```text tab=Output
email for order 1
first order only: 1
email for order 2
done
```

`emit` loops over a **copy** of the listeners (`[...set]`), so a listener that removes itself during `emit` (like `once`) does not disturb the loop. This is the **observer / publish–subscribe** pattern used by Node.js's `EventEmitter`, the DOM's `addEventListener` and state libraries.

## Interview Questions {#interview-questions}

#### How do you implement debounce, throttle, memoize and curry?

**These four are built with closures: `debounce` keeps a timer and restarts it on every call; `throttle` keeps the time of the last run and skips calls inside the interval; `memoize` keeps a cache keyed by the arguments; `curry` keeps the arguments collected so far until there are enough.**

Explained above: [debounce, throttle, memoize and curry](#debounce-throttle-memoize-and-curry)

#### How do you implement your own map, filter and reduce?

**Add methods to `Array.prototype` that loop over `this` with an index, call the callback with `(element, index, array)`, and build the result: `map` stores each return value, `filter` keeps elements whose callback returns true, and `reduce` carries an accumulator — using the first element when no initial value is given.**

Explained above: [Your Own map, filter and reduce](#your-own-map-filter-and-reduce)

#### How do you implement Promise.all?

**Return a new promise; for each input, wrap it in `Promise.resolve` and store its value at the same index when it fulfils, counting how many are still pending; resolve with the results array when the count reaches zero, and reject immediately when any input rejects. An empty input resolves at once with `[]`.**

Explained above: [Implementing Promise.all](#implementing-promise-all)

#### How do you deep clone an object?

**Recursively copy every level: return primitives as they are, create a new array or object for each object, and copy each property by calling the function again; handle special objects (`Date`, `Map`, `Set`) and circular references with a `WeakMap` of already-copied objects. In real code, use `structuredClone`.**

Explained above: [Deep Clone](#deep-clone)

#### How do you implement a concurrency limiter?

**Start at most `limit` "workers"; each worker repeatedly takes the next task index from a shared counter, awaits that task and stores its result at the same index, until no tasks are left; `Promise.all` waits for all the workers. This runs many async tasks without overloading a server.**

Explained above: [Concurrency Limiter](#concurrency-limiter)

#### How do you implement deepEqual?

**Two values are deeply equal when they are the same primitive, or when both are objects of the same kind with the same set of keys and every value is deeply equal; check identity first, then types, then key counts, then recurse into each key.**

Explained above: [deepEqual](#deepequal)

#### How do you implement an event emitter?

**Keep a `Map` from each event name to a set of listener functions: `on` adds a listener (and returns a function that removes it), `off` removes it, `once` wraps the listener so that it removes itself after the first call, and `emit` calls every listener of the event with the given arguments.**

Explained above: [Event Emitter](#event-emitter)

## References {#references}

- [Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) — MDN Web Docs, accessed 2026-11-23
- [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) — MDN Web Docs, accessed 2026-11-23
- [structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone) — MDN Web Docs, accessed 2026-11-23
- [Events: Class EventEmitter](https://nodejs.org/api/events.html#class-eventemitter) — Node.js documentation, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit (coding problems), accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (coding exercises), accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. GreatFrontEnd's `debounce` and `throttle` return an arrow function, so `this` inside them is the `this` of `debounce` itself, not the caller's; the versions on this site use a regular function with `fn.apply(this, args)`.
