---
description: JavaScript notes on Explicit Binding and Lost this: Fixing a Lost this, Method Chaining.
updated: 2026-11-24
layout: concepts
---

### Fixing a Lost this {#fixing-a-lost-this}

**Fix it by fixing `this` before the method is passed:** bind it (`obj.method.bind(obj)`), wrap the call in an arrow function (`() => obj.method()`), or define the method as an arrow-function class field so it always uses the instance.

```js tab
"use strict";
class Clicker {
  constructor() {
    this.clicks = 0;
  }
  handle() {
    this.clicks++;
    return this.clicks;
  }
}
const c = new Clicker();
const handler = c.handle; // the method is detached from c
try {
  handler();
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
const fixed1 = c.handle.bind(c); // fix 1: bind
const fixed2 = () => c.handle(); // fix 2: wrap in an arrow function
console.log(fixed1(), fixed2());
class Clicker2 {
  clicks = 0;
  handle = () => ++this.clicks; // fix 3: an arrow function class field
}
const c2 = new Clicker2();
const h2 = c2.handle;
console.log(h2(), h2());
```

```text tab=Output
TypeError: Cannot read properties of undefined (reading 'clicks')
1 2
1 2
```

This is exactly why older React class components wrote `this.handleClick = this.handleClick.bind(this)` in the constructor.

### Method Chaining {#method-chaining}

**Method chaining** is calling several methods one after another on the same object, as in `builder.select().from().where()`; it is implemented by making each method **return `this`**, so the next method is called on the same object.

```js tab
class QueryBuilder {
  constructor() {
    this.parts = [];
  }
  // returning this enables chaining
  select(f) {
    this.parts.push(`SELECT ${f}`);
    return this;
  }
  from(t) {
    this.parts.push(`FROM ${t}`);
    return this;
  }
  where(c) {
    this.parts.push(`WHERE ${c}`);
    return this;
  }
  build() {
    return this.parts.join(" ");
  }
}
console.log(
  new QueryBuilder().select("*").from("users").where("age > 18").build(),
);
```

```text tab=Output
SELECT * FROM users WHERE age > 18
```

Libraries such as jQuery and query builders use this pattern. (Array methods such as `map().filter()` also chain, but they return **new arrays**, not `this`.)

## Interview Questions {#interview-questions}

#### A method loses its this when passed as a callback. How do you fix it?

**Fix it by fixing `this` before the method is passed:** bind it (`obj.method.bind(obj)`), wrap the call in an arrow function (`() => obj.method()`), or define the method as an arrow-function class field so it always uses the instance.

Explained above: [Fixing a Lost this](#fixing-a-lost-this)

#### How do you implement method chaining?

**Method chaining** is calling several methods one after another on the same object, as in `builder.select().from().where()`; it is implemented by making each method **return `this`**, so the next method is called on the same object.

Explained above: [Method Chaining](#method-chaining)

## References {#references}

- [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) — MDN Web Docs (function, arrow, class, global and callback contexts), accessed 2026-11-23
- [bind()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind) — MDN Web Docs, accessed 2026-11-23
- [Arrow function expressions: cannot be used as methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#cannot_be_used_as_methods) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks (the `this` question set), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
