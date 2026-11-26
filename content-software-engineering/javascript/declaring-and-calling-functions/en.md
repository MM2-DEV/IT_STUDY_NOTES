---
description: JavaScript notes on Declaring and Calling Functions: Function Declaration vs Function Expression, Arrow Functions, First-Class Functions, The arguments Object.
updated: 2026-11-24
layout: concepts
---

### Function Declaration vs Function Expression {#function-declaration-vs-function-expression}

**A function declaration** (`function add() {}`) is a statement that defines a named function and is hoisted completely, so it can be called before its line; **a function expression** (`const add = function () {}`) creates a function as part of an expression and assigns it to a variable, so it can be used only after that line runs.

```js tab
console.log(add(2, 3)); // declaration: hoisted with its body
function add(a, b) {
  return a + b;
}

try {
  console.log(multiply(2, 3));
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
// expression: not available before this line
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(2, 3));
```

```text tab=Output
5
ReferenceError: Cannot access 'multiply' before initialization
6
```

**Follow-up:** an **arrow function** is always an expression, so it follows the same rules.

### Arrow Functions {#arrow-functions}

**An arrow function** (`(a, b) => a + b`) is a shorter function syntax from ES2015 that does **not** have its own `this`, `arguments` or `prototype` and cannot be used as a constructor; it takes `this` from the surrounding code (lexical `this`).

```js tab
const square = (n) => n * n; // implicit return
const makeUser = (name) => ({ name }); // returning an object needs ( )
console.log(square(4), makeUser("Rahim"));

const timer = {
  startRegular() {
    setTimeout(function () {
      console.log("regular:", this === timer);
    }, 0);
  },
  startArrow() {
    setTimeout(() => {
      console.log("arrow:", this === timer);
    }, 0);
  },
};
timer.startRegular();
timer.startArrow();

function regular() {
  return arguments.length;
}
const arrowFn = (...args) => args.length;
console.log(regular(1, 2, 3), arrowFn(1, 2, 3));
const Arrow = () => {};
try {
  new Arrow();
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
console.log(typeof regular.prototype, typeof Arrow.prototype);
```

```text tab=Output
16 { name: 'Rahim' }
3 3
TypeError: Arrow is not a constructor
object undefined
regular: false
arrow: true
```

(The two `timer` lines print last because `setTimeout` callbacks run after the rest of the script.)

**When to use which:**

1. **Arrow functions** for short callbacks (`map`, `filter`, promise handlers) and wherever you need the outer `this`, such as a callback inside a method.
2. **Regular functions** (or method shorthand) for **object methods** that use `this`, for constructors, and when you need `arguments`.

**Pitfall:** an arrow function used as an object method does not get the object as `this`: in `const o = { name: "A", hi: () => this.name }`, `this` is not `o`.

### First-Class Functions {#first-class-functions}

**JavaScript has first-class functions:** functions are values like any other — they can be stored in variables and objects, passed as arguments, returned from other functions, and given properties — because a function is a special kind of object.

```js tab
const greet = (name) => `Hello, ${name}`; // stored in a variable
const actions = { greet }; // stored in an object
// passed as an argument
function run(fn, value) {
  return fn(value);
}
// returned from a function
function makeGreeter(greeting) {
  return (name) => `${greeting}, ${name}`;
}
console.log(
  run(greet, "Rahim"),
  actions.greet("Nadia"),
  makeGreeter("Hi")("Karim"),
);
greet.calls = 0; // functions are objects: they can have properties
console.log(typeof greet, greet.calls, greet.length, greet.name);
```

```text tab=Output
Hello, Rahim Hello, Nadia Hi, Karim
function 0 1 greet
```

First-class functions are what make callbacks, higher-order functions, closures and functional programming possible. `fn.length` is the number of declared parameters (before the first default or rest parameter), and `fn.name` is the function's name.

### The arguments Object {#the-arguments-object}

**`arguments`** is an array-like object available inside every regular (non-arrow) function that holds all the values passed to it; **a rest parameter** (`...args`) collects the remaining arguments into a **real array**, works in arrow functions, and is the modern replacement.

```js tab
function sumArgs() {
  console.log(Array.isArray(arguments), arguments.length);
  return Array.from(arguments).reduce((a, b) => a + b, 0);
}
console.log(sumArgs(1, 2, 3));
function sumRest(...nums) {
  console.log(Array.isArray(nums));
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sumRest(1, 2, 3));
```

```text tab=Output
false 3
6
true
6
```

## Interview Questions {#interview-questions}

#### What is the difference between a function declaration and a function expression?

**A function declaration** (`function add() {}`) is a statement that defines a named function and is hoisted completely, so it can be called before its line; **a function expression** (`const add = function () {}`) creates a function as part of an expression and assigns it to a variable, so it can be used only after that line runs.

Explained above: [Function Declaration vs Function Expression](#function-declaration-vs-function-expression)

#### What is an arrow function? How is it different from a regular function?

**An arrow function** (`(a, b) => a + b`) is a shorter function syntax from ES2015 that does **not** have its own `this`, `arguments` or `prototype` and cannot be used as a constructor; it takes `this` from the surrounding code (lexical `this`).

Explained above: [Arrow Functions](#arrow-functions)

#### What are first-class functions?

**JavaScript has first-class functions:** functions are values like any other — they can be stored in variables and objects, passed as arguments, returned from other functions, and given properties — because a function is a special kind of object.

Explained above: [First-Class Functions](#first-class-functions)

#### What is the arguments object? How is it different from a rest parameter?

**`arguments`** is an array-like object available inside every regular (non-arrow) function that holds all the values passed to it; **a rest parameter** (`...args`) collects the remaining arguments into a **real array**, works in arrow functions, and is the modern replacement.

Explained above: [The arguments Object](#the-arguments-object)

## References {#references}

- [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — MDN Web Docs (declarations, expressions, recursion, closures), accessed 2026-11-23
- [Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) — MDN Web Docs, accessed 2026-11-23
- [First-class function](https://developer.mozilla.org/en-US/docs/Glossary/First-class_Function) and [Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function) — MDN Web Docs, accessed 2026-11-23
- [The arguments object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments) — MDN Web Docs, accessed 2026-11-23
- [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
