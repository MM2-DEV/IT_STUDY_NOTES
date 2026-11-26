---
description: JavaScript notes on How the Value of this Is Decided: The Binding Rules of this, this in the Global Scope, this in Methods and Extracted Methods, Lexical this in Arrow Functions, this in Nested Functions and Callbacks, this in Constructors and Classes, this in DOM Event Handlers.
updated: 2026-11-24
layout: concepts
---

### The Binding Rules of this {#the-binding-rules-of-this}

**`this`** is a special keyword that refers to the object a function is working with; for a regular function its value is **not** fixed when the function is written but is decided **when the function is called** (by the call site), while an arrow function takes `this` from the code around it.

**The rules, in order of priority:**

1. **`new` binding:** when a function is called with `new`, `this` is the newly created object.
2. **Explicit binding:** with `call`, `apply` or `bind`, `this` is the object you pass.
3. **Implicit (method) binding:** when a function is called as `object.method()`, `this` is the object **before the dot**.
4. **Default binding:** in a plain call `fn()`, `this` is `undefined` in strict mode, or the global object (`window` / `globalThis`) in non-strict mode.
5. **Arrow functions** ignore all the rules above: `this` is whatever `this` was in the surrounding (lexical) scope.

```js tab
"use strict";
const user = {
  name: "Rahim",
  greet() {
    return `Hi, ${this?.name}`;
  },
};
// 1. Method call: this = the object before the dot
console.log(user.greet());
// 2. Plain call: this = undefined in strict mode (globalThis in sloppy mode)
const extracted = user.greet;
console.log(extracted());
// 3. Explicit binding: call / apply / bind
console.log(extracted.call({ name: "Karim" }));
// 4. new: this = the newly created object
function Person(name) {
  this.name = name;
}
console.log(new Person("Nadia").name);
// 5. Arrow function: this = this of the surrounding code
const outer = {
  name: "Outer",
  make() {
    return () => this.name;
  },
};
console.log(outer.make()());
```

```text tab=Output
Hi, Rahim
Hi, undefined
Hi, Karim
Nadia
Outer
```

**Interview tip:** to find `this`, look at **how the function is called**, not where it is defined — unless it is an arrow function, in which case look at where it is **defined**.

**Strict mode:** the second output line shows it — the detached call `extracted()` gets `this === undefined`. Classes and ES modules are always strict, so in modern code a detached method always has `this === undefined` (in non-strict scripts it would be the global object).

### this in the Global Scope {#this-in-the-global-scope}

**At the top level, `this` depends on the environment:** in a classic browser script it is the global object `window`; in an ES module it is `undefined`; and in a Node.js CommonJS file it is `module.exports` (an empty object at first), not the global object.

```js tab=CommonJS
console.log(this === module.exports, this === globalThis);
function sloppy() {
  return this === globalThis;
}
console.log(sloppy());
```

```text tab="CommonJS output"
true false
true
```

```js tab="ES module (.mjs)"
console.log(this);
```

```text tab="ES module output"
undefined
```

To reach the global object in any environment, use `globalThis` instead of `this`.

### this in Methods and Extracted Methods {#this-in-methods-and-extracted-methods}

**When a function is called as a method, `object.method()`, `this` is the object before the dot; but if the method is extracted — stored in a variable or passed as a callback — and called without the object, the link is lost and `this` becomes `undefined` (strict) or the global object (non-strict).**

```js tab
const obj = {
  name: "obj",
  getName() {
    return this.name;
  },
};
const getName = obj.getName;
console.log(obj.getName());
console.log(getName()); // non-strict: this = globalThis, which has no name
console.log(getName.apply(obj));
```

```text tab=Output
obj
undefined
obj
```

`this` is decided by the **call**, not by where the function is stored: `getName` is the same function as `obj.getName`, but it is called without an object. **Browser difference:** in a browser classic script, `getName()` prints an empty string, because `window.name` already exists and is `""`.

Passing a method as a callback (`setTimeout(obj.getName, 0)`, `button.onclick = obj.handle`, `onClick={this.handle}` in a React class component) extracts it in exactly the same way. The fixes are shown under "Explicit Binding and Lost this".

### Lexical this in Arrow Functions {#lexical-this-in-arrow-functions}

**An arrow function has no `this` of its own: it uses the `this` of the scope in which it was defined (lexical `this`), and that value can never be changed — not by the call site, not by `call`, `apply` or `bind`.** A regular function has a **dynamic** `this` that depends on each call.

```js tab
const shape = {
  radius: 10,
  diameter() {
    return this.radius * 2;
  },
  perimeter: () => 2 * Math.PI * this.radius,
};
console.log(shape.diameter());
console.log(shape.perimeter());
```

```text tab=Output
20
NaN
```

`perimeter` is an arrow function defined in an object literal. An object literal does **not** create a scope for `this`, so the arrow function takes `this` from the top level of the file, where there is no `radius`; `2 * Math.PI * undefined` is `NaN`.

### this in Nested Functions and Callbacks {#this-in-nested-functions-and-callbacks}

**A regular function nested inside a method — including a callback passed to `forEach` or `setTimeout` — gets its own `this` from its own call, so it loses the method's object;** an arrow function (or the old `const self = this` pattern) keeps the method's `this`.

```js tab
const team = {
  name: "Dev Team",
  members: ["Rahim", "Karim"],
  listRegular() {
    this.members.forEach(function (m) {
      console.log("regular:", m, this === team); // inner regular function: its own this
    });
  },
  listArrow() {
    this.members.forEach((m) => {
      console.log("arrow:", m, "of", this.name);
    });
  },
  listSelf() {
    const self = this; // the old fix
    this.members.forEach(function (m) {
      console.log("self:", m, "of", self.name);
    });
  },
};
team.listRegular();
team.listArrow();
team.listSelf();
```

```text tab=Output
regular: Rahim false
regular: Karim false
arrow: Rahim of Dev Team
arrow: Karim of Dev Team
self: Rahim of Dev Team
self: Karim of Dev Team
```

The same happens with timers:

```js tab
const counter = {
  count: 0,
  startBroken() {
    setTimeout(function () {
      console.log("broken:", this === counter, this.count);
    }, 0);
  },
  startFixed() {
    setTimeout(() => {
      this.count++;
      console.log("fixed:", this.count);
    }, 0);
  },
};
counter.startBroken();
counter.startFixed();
```

```text tab=Output
broken: false undefined
fixed: 1
```

**Environment difference:** inside a regular `setTimeout` callback, `this` is `window` in a browser, but in Node.js it is the internal `Timeout` object. In both cases it is **not** `counter`, which is the point of the question.

**Fixes (from modern to old):** use an arrow function; pass `thisArg` (many array methods accept it: `arr.forEach(fn, this)`); use `bind(this)`; or save `const self = this`.

### this in Constructors and Classes {#this-in-constructors-and-classes}

**When a function is called with `new`, JavaScript creates a new empty object, sets its prototype, runs the function with `this` set to that object, and returns it;** inside a class, `this` in the constructor and in methods is the instance, and in a static method it is the class itself. Arrow functions cannot be constructors because they have no `this` of their own and no `prototype`.

```js tab
function Car(model) {
  this.model = model; // this = the new object created by new
}
const car = new Car("Corolla");
console.log(car.model);
class Account {
  constructor(owner) {
    this.owner = owner;
  }
  describe() {
    return `Account of ${this.owner}`;
  }
  // in a static method, this = the class
  static create(owner) {
    return new this(owner);
  }
}
console.log(Account.create("Rahim").describe());
```

```text tab=Output
Corolla
Account of Rahim
```

**The four steps of `new Car("Corolla")`:**

1. A new empty object is created.
2. Its prototype is set to `Car.prototype`.
3. `Car` runs with `this` bound to the new object.
4. The new object is returned (unless the function returns another object).

An arrow function cannot perform step 2 (it has no `prototype`) or step 3 (its `this` cannot be bound), so `new arrowFn()` throws `TypeError: … is not a constructor` (see [Arrow Functions](/software-engineering/javascript/declaring-and-calling-functions#arrow-functions)).

### this in DOM Event Handlers {#this-in-dom-event-handlers}

**In an event handler registered with a regular function, `this` is the element the handler is attached to (the same as `event.currentTarget`); in an arrow-function handler, `this` is the surrounding `this`, so use `event.currentTarget` instead.**

```js
button.addEventListener("click", function (event) {
  console.log(this === event.currentTarget); // true: the button
});
button.addEventListener("click", (event) => {
  console.log(event.currentTarget); // use this instead of this
});
```

**Pitfall:** `button.addEventListener("click", obj.handle)` loses `obj`, because the method is extracted; inside `handle`, `this` is the button. Use `obj.handle.bind(obj)` or `() => obj.handle()`.

## Interview Questions {#interview-questions}

#### What is this in JavaScript, and how is its value decided?

**`this`** is a special keyword that refers to the object a function is working with; for a regular function its value is **not** fixed when the function is written but is decided **when the function is called** (by the call site), while an arrow function takes `this` from the code around it.

Explained above: [The Binding Rules of this](#the-binding-rules-of-this)

#### What is the value of this in the global scope?

**At the top level, `this` depends on the environment:** in a classic browser script it is the global object `window`; in an ES module it is `undefined`; and in a Node.js CommonJS file it is `module.exports` (an empty object at first), not the global object.

Explained above: [this in the Global Scope](#this-in-the-global-scope)

#### How does this behave in an object method? What happens when you extract a method?

**When a function is called as a method, `object.method()`, `this` is the object before the dot; but if the method is extracted — stored in a variable or passed as a callback — and called without the object, the link is lost and `this` becomes `undefined` (strict) or the global object (non-strict).**

Explained above: [this in Methods and Extracted Methods](#this-in-methods-and-extracted-methods)

#### How does this behave in an arrow function? What is lexical this?

**An arrow function has no `this` of its own: it uses the `this` of the scope in which it was defined (lexical `this`), and that value can never be changed — not by the call site, not by `call`, `apply` or `bind`.** A regular function has a **dynamic** `this` that depends on each call.

Explained above: [Lexical this in Arrow Functions](#lexical-this-in-arrow-functions)

#### How does this behave in nested functions and callbacks such as setTimeout?

**A regular function nested inside a method — including a callback passed to `forEach` or `setTimeout` — gets its own `this` from its own call, so it loses the method's object;** an arrow function (or the old `const self = this` pattern) keeps the method's `this`.

Explained above: [this in Nested Functions and Callbacks](#this-in-nested-functions-and-callbacks)

#### How does this work in constructors and classes? Why can arrow functions not be constructors?

**When a function is called with `new`, JavaScript creates a new empty object, sets its prototype, runs the function with `this` set to that object, and returns it;** inside a class, `this` in the constructor and in methods is the instance, and in a static method it is the class itself. Arrow functions cannot be constructors because they have no `this` of their own and no `prototype`.

Explained above: [this in Constructors and Classes](#this-in-constructors-and-classes)

#### How does this work in DOM event handlers?

**In an event handler registered with a regular function, `this` is the element the handler is attached to (the same as `event.currentTarget`); in an arrow-function handler, `this` is the surrounding `this`, so use `event.currentTarget` instead.**

Explained above: [this in DOM Event Handlers](#this-in-dom-event-handlers)

## References {#references}

- [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) — MDN Web Docs (function, arrow, class, global and callback contexts), accessed 2026-11-23
- [Function.prototype.call()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call), [apply()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply) and [bind()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind) — MDN Web Docs, accessed 2026-11-23
- [new](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) — MDN Web Docs (the steps of `new`), accessed 2026-11-23
- [Arrow function expressions: cannot be used as methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#cannot_be_used_as_methods) — MDN Web Docs, accessed 2026-11-23
- [Modules: CommonJS modules](https://nodejs.org/api/modules.html#the-module-wrapper) — Node.js documentation (the module wrapper and `this`), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks (the `this` question set), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. dev.to says that `this` at the top level in strict mode is `undefined`; strict mode does not change the top-level `this` of a classic script (it is still `window`) — it is `undefined` at the top level of an **ES module** and inside a strict plain function call (MDN, `this`).
