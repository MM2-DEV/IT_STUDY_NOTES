---
description: JavaScript notes on Hoisting and the Temporal Dead Zone: Hoisting, The Temporal Dead Zone (TDZ), Hoisting Output Examples.
updated: 2026-11-24
layout: concepts
---

### Hoisting {#hoisting}

**Hoisting** is JavaScript's behaviour of processing declarations before any code runs, so that variables and functions can be referred to before the line where they are declared; only the **declarations** are hoisted, not the assignments, and different kinds of declarations are hoisted differently.

```js tab
console.log(sayHi()); // function declaration: fully hoisted
function sayHi() {
  return "hi";
}

console.log(v); // var: hoisted, initialised to undefined
var v = 1;

try {
  console.log(l);
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
let l = 2;

try {
  greet();
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
var greet = () => "hello"; // only the var is hoisted, not the function

try {
  new User();
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
class User {}
```

```text tab=Output
hi
undefined
ReferenceError: Cannot access 'l' before initialization
TypeError: greet is not a function
ReferenceError: Cannot access 'User' before initialization
```

| Declaration | Hoisted? | Value before the declaration line |
| --- | --- | --- |
| Function declaration | A function declaration is hoisted completely, with its body. | A function declaration can be called before its line. |
| `var` | A `var` is hoisted and initialised to `undefined`. | Reading a `var` early gives `undefined`. |
| `let` and `const` | `let` and `const` are hoisted but not initialised. | Reading them early throws a `ReferenceError` (Temporal Dead Zone). |
| `class` | A class declaration is hoisted but not initialised. | Using a class early throws a `ReferenceError`. |

**Pitfall:** hoisting does **not** physically move code; it is the result of the creation phase of the execution context.

### The Temporal Dead Zone (TDZ) {#the-temporal-dead-zone-tdz}

**The Temporal Dead Zone (TDZ)** is the period between the start of a scope and the line where a `let`, `const` or `class` is declared; during this time the variable exists but cannot be accessed, and any access throws a `ReferenceError`.

```js tab
let total = 10;
function calc() {
  // the TDZ for the inner total starts here
  try {
    console.log(total);
  } catch (e) {
    console.log(e.constructor.name + ": " + e.message);
  }
  let total = 20; // the TDZ ends here
  console.log(total);
}
calc();
console.log(typeof undeclaredVar);
try {
  typeof inTdz;
  let inTdz = 1;
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
```

```text tab=Output
ReferenceError: Cannot access 'total' before initialization
20
undefined
ReferenceError: Cannot access 'inTdz' before initialization
```

1. Inside `calc`, the inner `total` is hoisted to the top of the function, so it shadows the outer `total` even before its line. Reading it then throws — the code does **not** fall back to the outer `total = 10`.
2. `typeof` on a never-declared variable is safe (`"undefined"`), but `typeof` on a variable in its TDZ throws.

**Why the TDZ exists:** it catches the bug of using a variable before it has a value (with `var` this silently gives `undefined`), and it makes `const` meaningful: a `const` can never be seen without its value.

### Hoisting Output Examples {#hoisting-output-examples}

**All these questions are solved with the same two rules:** declarations are processed before the code runs, and a local declaration hides an outer variable with the same name for the whole function.

**A local `var` hoisted above an outer variable:**

```js tab
var a = 10;
function show() {
  console.log(a); // the local var a is hoisted inside show
  var a = 20;
}
show();
```

```text tab=Output
undefined
```

Inside `show`, the creation phase creates a **local** `a` set to `undefined`, which shadows the global `a`. It is read as `var a; console.log(a); a = 20;`.

**Two function declarations with the same name:**

```js tab
function getValue() {
  return "first";
}
console.log(getValue());
function getValue() {
  return "second";
}
```

```text tab=Output
second
```

Both declarations are hoisted before the code runs; the second overwrites the first, so even the call written before it uses the second.

## Interview Questions {#interview-questions}

#### What is hoisting? How does it work with var, let, const, functions and classes?

**Hoisting** is JavaScript's behaviour of processing declarations before any code runs, so that variables and functions can be referred to before the line where they are declared; only the **declarations** are hoisted, not the assignments, and different kinds of declarations are hoisted differently.

Explained above: [Hoisting](#hoisting)

#### What is the Temporal Dead Zone (TDZ)?

**The Temporal Dead Zone (TDZ)** is the period between the start of a scope and the line where a `let`, `const` or `class` is declared; during this time the variable exists but cannot be accessed, and any access throws a `ReferenceError`.

Explained above: [The Temporal Dead Zone (TDZ)](#the-temporal-dead-zone-tdz)

#### What do these hoisting output questions print?

**All these questions are solved with the same two rules:** declarations are processed before the code runs, and a local declaration hides an outer variable with the same name for the whole function.

Explained above: [Hoisting Output Examples](#hoisting-output-examples)

## References {#references}

- [Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting) — MDN Web Docs, accessed 2026-11-23
- [let: temporal dead zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz) — MDN Web Docs, accessed 2026-11-23
- [ECMA-262: Execution Contexts](https://tc39.es/ecma262/#sec-execution-contexts) — ECMAScript Language Specification, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
