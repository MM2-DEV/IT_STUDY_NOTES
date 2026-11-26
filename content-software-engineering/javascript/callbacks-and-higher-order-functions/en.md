---
description: JavaScript notes on Callbacks and Higher-Order Functions: Callback Functions, Higher-Order Functions, Callback vs Higher-Order Function.
updated: 2026-11-24
layout: concepts
---

### Callback Functions {#callback-functions}

**A callback** is a function passed as an argument to another function, which calls it ("calls it back") at the right time — immediately, as in `array.map(fn)`, or later, when an asynchronous task such as a timer, an event or a network request finishes.

```js tab
function processOrder(orderId, onDone) {
  console.log("processing", orderId);
  onDone(`order ${orderId} complete`); // the callback is called back
}
processOrder(7, (msg) => {
  console.log(msg);
});

// synchronous callbacks
[3, 1, 2]
  .sort((a, b) => a - b)
  .forEach((n) => {
    console.log("item", n);
  });

setTimeout(() => {
  console.log("asynchronous callback runs last");
}, 0);
console.log("end of script");
```

```text tab=Output
processing 7
order 7 complete
item 1
item 2
item 3
end of script
asynchronous callback runs last
```

**Why we need callbacks:**

1. **Customising behaviour:** `sort`, `map` and `filter` do the looping, and the callback says what to do with each item.
2. **Asynchronous work:** JavaScript cannot wait (it is single-threaded), so it hands a callback to the runtime — "run this when the timer ends / the button is clicked / the data arrives" — and continues with other work.
3. **Events:** `button.addEventListener("click", handler)` registers a callback.

**Pitfall — callback hell:** many nested asynchronous callbacks become hard to read and to handle errors in. Promises and `async`/`await` solve this (see [Callbacks and Promises](/software-engineering/javascript/callbacks-and-promises)).

### Higher-Order Functions {#higher-order-functions}

**A higher-order function** is a function that takes another function as an argument, returns a function, or both; examples are `map`, `filter`, `reduce`, `forEach`, `setTimeout` and `addEventListener`.

```js tab
// Takes a function as an argument
function repeat(times, action) {
  for (let i = 1; i <= times; i++) action(i);
}
repeat(2, (i) => {
  console.log("run", i);
});

// Returns a function
function withLogging(fn) {
  return (...args) => {
    const result = fn(...args);
    console.log(`${fn.name}(${args}) = ${result}`);
    return result;
  };
}
const add = (a, b) => a + b;
withLogging(add)(2, 3);

// Built-in higher-order functions
const prices = [100, 250, 400];
console.log(
  prices
    .map((p) => p * 1.15)
    .filter((p) => p > 200)
    .reduce((sum, p) => sum + p, 0),
);
```

```text tab=Output
run 1
run 2
add(2,3) = 5
747.5
```

**Benefits:**

1. **Reuse:** the general logic (repeating, logging, looping) is written once, and the specific behaviour is passed in.
2. **Abstraction:** `prices.map(...)` says *what* to do, not *how* to loop.
3. **Composition:** small functions can be combined into bigger ones (see [Function Composition: compose and pipe](/software-engineering/javascript/pure-functions-and-functional-techniques#function-composition-compose-and-pipe)).

### Callback vs Higher-Order Function {#callback-vs-higher-order-function}

**The higher-order function is the function that accepts (or returns) another function; the callback is the function that is passed in.** In `[1, 2].map((n) => n * 2)`, `map` is the higher-order function and `(n) => n * 2` is the callback.

## Interview Questions {#interview-questions}

#### What is a callback function? Why do we need callbacks?

**A callback** is a function passed as an argument to another function, which calls it ("calls it back") at the right time — immediately, as in `array.map(fn)`, or later, when an asynchronous task such as a timer, an event or a network request finishes.

Explained above: [Callback Functions](#callback-functions)

#### What is a higher-order function?

**A higher-order function** is a function that takes another function as an argument, returns a function, or both; examples are `map`, `filter`, `reduce`, `forEach`, `setTimeout` and `addEventListener`.

Explained above: [Higher-Order Functions](#higher-order-functions)

#### What is the difference between a callback and a higher-order function?

**The higher-order function is the function that accepts (or returns) another function; the callback is the function that is passed in.** In `[1, 2].map((n) => n * 2)`, `map` is the higher-order function and `(n) => n * 2` is the callback.

Explained above: [Callback vs Higher-Order Function](#callback-vs-higher-order-function)

## References {#references}

- [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — MDN Web Docs (declarations, expressions, recursion, closures), accessed 2026-11-23
- [Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
