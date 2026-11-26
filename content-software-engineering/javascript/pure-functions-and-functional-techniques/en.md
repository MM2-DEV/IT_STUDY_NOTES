---
description: JavaScript notes on Pure Functions and Functional Techniques: Pure and Impure Functions, Currying, Function Composition: compose and pipe, Recursion.
updated: 2026-11-24
layout: concepts
---

### Pure and Impure Functions {#pure-and-impure-functions}

**A pure function** always returns the same output for the same input and has no side effects (it does not change anything outside itself); **an impure function** depends on or changes external state — a global variable, its arguments, the DOM, the network, the time or a random number.

```js tab
// Pure: same input -> same output, no side effects
const addTax = (price, rate) => price + price * rate;
console.log(addTax(100, 0.15), addTax(100, 0.15));

// Impure: depends on and changes outside state
let total = 0;
function addToTotal(amount) {
  total += amount; // side effect: changes a variable outside the function
  return total;
}
console.log(addToTotal(10), addToTotal(10)); // same input, different output

// Pure version of "add an item": returns a new array instead of changing the old one
const addItemPure = (cart, item) => [...cart, item];
const cart = ["pen"];
const newCart = addItemPure(cart, "book");
console.log(cart, newCart);
```

```text tab=Output
115 115
10 20
[ 'pen' ] [ 'pen', 'book' ]
```

**Common side effects:** changing a global variable or an argument, writing to the DOM, `console.log`, network requests, writing to storage, and reading `Date.now()` or `Math.random()`.

**Benefits of pure functions:**

1. They are **easy to test**: give an input, check the output, with no setup.
2. They are **predictable** and easy to reason about.
3. Their results can be **cached (memoized)**, because the same input always gives the same output.

Real programs need side effects; the goal is to keep the core logic pure and push side effects to the edges. React expects components and reducers to be pure, and Redux reducers **must** be pure.

### Currying {#currying}

**Currying** is the technique of transforming a function that takes several arguments, `f(a, b, c)`, into a chain of functions that each take one argument, `f(a)(b)(c)`; it is built with closures and is used to create specialised functions by fixing some arguments in advance.

```js tab
// Manual currying
const add = (a) => (b) => (c) => a + b + c;
console.log(add(1)(2)(3));

// Generic curry: collect arguments until there are enough
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}
const volume = (l, w, h) => l * w * h;
const cv = curry(volume);
console.log(cv(2)(3)(4), cv(2, 3)(4), cv(2)(3, 4), cv(2, 3, 4));

// Practical use: fix one argument in advance
const discount = curry((rate, price) => price - price * rate);
const tenPercentOff = discount(0.1);
console.log([100, 500].map(tenPercentOff));
```

```text tab=Output
6
24 24 24 24
[ 90, 450 ]
```

**How the generic `curry` works:**

1. `fn.length` tells how many arguments the original function needs (3 for `volume`).
2. If enough arguments have been collected, it calls the original function.
3. Otherwise it returns a new function that remembers the arguments so far (a closure) and waits for more.

**Currying vs partial application:** currying always produces one-argument steps; partial application fixes some arguments and returns a function for the rest (for example with `bind`).

### Function Composition: compose and pipe {#function-composition-compose-and-pipe}

**Function composition** is combining small functions into a new function in which the output of one becomes the input of the next; **`compose`** applies the functions from right to left, and **`pipe`** applies them from left to right.

```js tab
const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const slug = (s) => s.replace(/\s+/g, "-");

// right to left
const compose =
  (...fns) =>
  (x) =>
    fns.reduceRight((acc, fn) => fn(acc), x);
// left to right
const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((acc, fn) => fn(acc), x);

console.log(compose(slug, lower, trim)("  Hello World JS  "));
console.log(pipe(trim, lower, slug)("  Hello World JS  "));
```

```text tab=Output
hello-world-js
hello-world-js
```

`compose(f, g, h)(x)` means `f(g(h(x)))`, the same order as in mathematics; `pipe(h, g, f)(x)` means the same thing but is read in the order the steps happen, which most people find easier. Composition works best with small, pure, one-argument functions.

### Recursion {#recursion}

**A recursive function** is a function that calls itself to solve a smaller version of the same problem; it must have a **base case** that stops the recursion, otherwise it runs until the call stack overflows.

```js tab
function factorial(n) {
  if (n <= 1) return 1; // base case: stops the recursion
  return n * factorial(n - 1); // recursive case: a smaller problem
}
console.log(factorial(5));

function flatten(arr) {
  return arr.reduce(
    (acc, item) =>
      Array.isArray(item) ? acc.concat(flatten(item)) : acc.concat(item),
    [],
  );
}
console.log(flatten([1, [2, [3, [4]], 5]]));

function sumTree(node) {
  return node.value + (node.children ?? []).reduce((s, c) => s + sumTree(c), 0);
}
console.log(
  sumTree({
    value: 1,
    children: [{ value: 2 }, { value: 3, children: [{ value: 4 }] }],
  }),
);

const noBase = (n) => noBase(n + 1);
try {
  noBase(0);
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
```

```text tab=Output
120
[ 1, 2, 3, 4, 5 ]
10
RangeError: Maximum call stack size exceeded
```

1. **Every recursive function needs:** a base case, and a recursive case that moves towards the base case.
2. **Recursion fits nested data:** nested arrays, trees (menus, comments, the DOM, file systems) and JSON.
3. **Limit:** each call adds a frame to the call stack; very deep recursion throws `RangeError: Maximum call stack size exceeded`. For very deep data, use a loop with your own stack. JavaScript engines (except Safari's) do not implement tail-call optimisation, so tail recursion does not avoid this.

## Interview Questions {#interview-questions}

#### What are pure and impure functions?

**A pure function** always returns the same output for the same input and has no side effects (it does not change anything outside itself); **an impure function** depends on or changes external state — a global variable, its arguments, the DOM, the network, the time or a random number.

Explained above: [Pure and Impure Functions](#pure-and-impure-functions)

#### What is currying?

**Currying** is the technique of transforming a function that takes several arguments, `f(a, b, c)`, into a chain of functions that each take one argument, `f(a)(b)(c)`; it is built with closures and is used to create specialised functions by fixing some arguments in advance.

Explained above: [Currying](#currying)

#### What is function composition? What are compose and pipe?

**Function composition** is combining small functions into a new function in which the output of one becomes the input of the next; **`compose`** applies the functions from right to left, and **`pipe`** applies them from left to right.

Explained above: [Function Composition: compose and pipe](#function-composition-compose-and-pipe)

#### What is a recursive function?

**A recursive function** is a function that calls itself to solve a smaller version of the same problem; it must have a **base case** that stops the recursion, otherwise it runs until the call stack overflows.

Explained above: [Recursion](#recursion)

## References {#references}

- [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — MDN Web Docs (declarations, expressions, recursion, closures), accessed 2026-11-23
- [The arguments object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments) — MDN Web Docs, accessed 2026-11-23
- [Pure function](https://react.dev/learn/keeping-components-pure) — React documentation, "Keeping Components Pure", accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
