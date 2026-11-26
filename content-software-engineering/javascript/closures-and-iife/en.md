---
description: JavaScript notes on Closures and IIFE: Closures, Practical Uses of Closures, Lexical Scope vs Closure, setTimeout in a Loop with var and let, Closures and Memory Leaks, IIFE.
updated: 2026-11-24
layout: concepts
---

### Closures {#closures}

**A closure** is a function together with the variables of the scope in which it was created; it lets an inner function keep accessing the outer function's variables even after the outer function has finished running.

```js tab
function makeCounter() {
  let count = 0; // private: only the inner functions can reach it
  return {
    increment() {
      count++;
      return count;
    },
    reset() {
      count = 0;
    },
  };
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1.increment(), c1.increment(), c2.increment());
console.log(c1.count); // not accessible from outside
```

```text tab=Output
1 2 1
undefined
```

**How it works internally:**

1. When `makeCounter()` runs, a new environment (scope) is created that holds `count`.
2. The inner functions `increment` and `reset` are created inside that environment, and each keeps a hidden reference to it (the `[[Environment]]` slot).
3. `makeCounter` returns. Normally its variables would be garbage-collected, but the returned functions still reference the environment, so it stays alive.
4. Each call to `makeCounter()` creates a **new** environment, so `c1` and `c2` have separate counts.
5. The closure holds a reference to the **variable**, not a copy of its value, so it always sees the latest value.

```js tab
function createLogger() {
  let message = "first";
  // reads the variable, not a copy
  const log = () => {
    console.log(message);
  };
  message = "second";
  return log;
}
createLogger()();
```

```text tab=Output
second
```

**Interview answer for "where have you used closures?":** event handlers and callbacks that use variables from the surrounding function; React hooks (every handler inside a component is a closure over that render's props and state); debounce and throttle helpers; memoization caches; and private state in modules.

### Practical Uses of Closures {#practical-uses-of-closures}

**Closures are used to keep private state and to create configured functions:** data privacy (private variables and the module pattern), function factories, memoization caches, `once` functions, debouncing and throttling, and callbacks that remember their context.

```js tab
// 1. Function factory
const multiplier = (factor) => (n) => n * factor;
const double = multiplier(2),
  triple = multiplier(3);
console.log(double(5), triple(5));

// 2. Memoization (cache kept in a closure)
function memoize(fn) {
  const cache = new Map();
  return (n) => {
    if (cache.has(n)) return `${cache.get(n)} (cached)`;
    const result = fn(n);
    cache.set(n, result);
    return result;
  };
}
const slowSquare = (n) => n * n;
const fastSquare = memoize(slowSquare);
console.log(fastSquare(9), fastSquare(9));

// 3. once(): run a function only one time
function once(fn) {
  let done = false,
    result;
  return (...args) => (done ? result : ((done = true), (result = fn(...args))));
}
const init = once(() => {
  console.log("initialising");
  return "ready";
});
console.log(init(), init());
```

```text tab=Output
10 15
81 81 (cached)
initialising
ready ready
```

1. **Private variables / module pattern:** `makeCounter` above exposes `increment` and `reset` but hides `count`.
2. **Function factories:** `multiplier(2)` returns a new function that remembers `factor`.
3. **Memoization:** the `cache` lives in the closure, shared by every call of `fastSquare`.
4. **Once:** `done` remembers whether the function has already run.
5. **Debounce and throttle:** the timer ID is kept in a closure (see [Debouncing, Throttling and Optimization Techniques](/software-engineering/javascript/debouncing-throttling-and-optimization-techniques)).

### Lexical Scope vs Closure {#lexical-scope-vs-closure}

**Lexical scope** is the rule that decides which variables a function can access, based on where it is written; **a closure** is what makes that rule keep working after the outer function has returned — the function carries its lexical environment with it.

### setTimeout in a Loop with var and let {#settimeout-in-a-loop-with-var-and-let}

**With `var` it prints `3 3 3`, and with `let` it prints `0 1 2`:** `var` creates one variable shared by every iteration, and by the time the timers run the loop has finished and `i` is `3`; `let` creates a new binding for each iteration, so each callback closes over its own value.

```js tab
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var:", i);
  }, 0);
}
// Fix 1: let creates a new binding per iteration
for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log("let:", j);
  }, 0);
}
// Fix 2: an IIFE captures the current value
for (var k = 0; k < 3; k++) {
  ((n) => {
    setTimeout(() => {
      console.log("IIFE:", n);
    }, 0);
  })(k);
}
```

```text tab=Output
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
IIFE: 0
IIFE: 1
IIFE: 2
```

1. `setTimeout` callbacks run only after the loop has completed (see the event loop).
2. All three `var` callbacks close over the **same** `i`, which is `3` at the end.
3. **Fixes:** use `let`; pass the value into an IIFE (a new scope per iteration); or pass it as the third argument of `setTimeout(fn, 0, i)`.

### Closures and Memory Leaks {#closures-and-memory-leaks}

**Yes: a closure keeps every variable it uses alive for as long as the closure itself is reachable,** so a long-lived closure — an event listener that is never removed, a timer that is never cleared, or a function stored in a global cache — can keep large objects in memory that are no longer needed.

```js tab
function attachHandler() {
  const bigData = new Array(1_000_000).fill("x"); // a large array
  return function handler() {
    return bigData.length; // the closure keeps bigData reachable
  };
}
let handler = attachHandler();
console.log(handler());
handler = null; // now bigData can be garbage-collected
console.log(handler);
```

```text tab=Output
1000000
null
```

A closure is not a leak by itself: the memory is freed when the closure is no longer reachable. Leaks happen when the closure is kept by mistake.

**How to avoid leaks:**

1. Remove event listeners (`removeEventListener`, or an `AbortController` signal) when the element or component is destroyed.
2. Clear timers with `clearInterval` and `clearTimeout`.
3. Do not capture large objects you do not need; copy only the small value you need into a local variable.
4. In React, return a cleanup function from `useEffect`.

Finding leaks with the DevTools memory tools is covered on [Finding Memory Leaks](/software-engineering/javascript/memory-and-garbage-collection#finding-memory-leaks).

### IIFE {#iife}

**An IIFE (Immediately Invoked Function Expression)** is a function expression that is defined and called at the same moment, written as `(function () { … })()`; it creates a private scope, so its variables do not leak into the global scope.

```js tab
(function () {
  const secret = "inside the IIFE";
  console.log(secret);
})();
const counterModule = (() => {
  let count = 0;
  return { inc: () => ++count, get: () => count };
})();
counterModule.inc();
counterModule.inc();
console.log(counterModule.get(), typeof secret);
(async () => {
  const data = await Promise.resolve("async IIFE result");
  console.log(data);
})();
```

```text tab=Output
inside the IIFE
2 undefined
async IIFE result
```

**Why the brackets?** A line that starts with `function` is read as a function **declaration**, which cannot be called immediately. The surrounding `( )` turn it into an **expression**, and the final `()` calls it.

**Uses:**

1. **Avoid polluting the global scope** in scripts that are not modules (the main use before ES modules).
2. **The module pattern:** return an object of public functions while keeping the data private (`counterModule` above).
3. **Capture a value in a loop** with `var` (the fix shown above).

Today ES modules and block scope (`{ }` with `let`/`const`) replace most IIFE uses, but the pattern still appears in older code and in interviews.

## Interview Questions {#interview-questions}

#### What is a closure? How does it work?

**A closure** is a function together with the variables of the scope in which it was created; it lets an inner function keep accessing the outer function's variables even after the outer function has finished running.

Explained above: [Closures](#closures)

#### What are the practical uses of closures?

**Closures are used to keep private state and to create configured functions:** data privacy (private variables and the module pattern), function factories, memoization caches, `once` functions, debouncing and throttling, and callbacks that remember their context.

Explained above: [Practical Uses of Closures](#practical-uses-of-closures)

#### What is the difference between lexical scope and a closure?

**Lexical scope** is the rule that decides which variables a function can access, based on where it is written; **a closure** is what makes that rule keep working after the outer function has returned — the function carries its lexical environment with it.

Explained above: [Lexical Scope vs Closure](#lexical-scope-vs-closure)

#### What is the output of setTimeout inside a for loop with var and let? How do you fix the var version?

**With `var` it prints `3 3 3`, and with `let` it prints `0 1 2`:** `var` creates one variable shared by every iteration, and by the time the timers run the loop has finished and `i` is `3`; `let` creates a new binding for each iteration, so each callback closes over its own value.

Explained above: [setTimeout in a Loop with var and let](#settimeout-in-a-loop-with-var-and-let)

#### Can closures cause memory leaks?

**Yes: a closure keeps every variable it uses alive for as long as the closure itself is reachable,** so a long-lived closure — an event listener that is never removed, a timer that is never cleared, or a function stored in a global cache — can keep large objects in memory that are no longer needed.

Explained above: [Closures and Memory Leaks](#closures-and-memory-leaks)

#### What is an IIFE, and why is it used?

**An IIFE (Immediately Invoked Function Expression)** is a function expression that is defined and called at the same moment, written as `(function () { … })()`; it creates a private scope, so its variables do not leak into the global scope.

Explained above: [IIFE](#iife)

## References {#references}

- [Scope](https://developer.mozilla.org/en-US/docs/Glossary/Scope) — MDN Web Docs, accessed 2026-11-23
- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — MDN Web Docs (lexical scoping, closures in loops, performance), accessed 2026-11-23
- [IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
