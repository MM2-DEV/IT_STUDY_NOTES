---
description: JavaScript notes on Strict Mode.
updated: 2026-11-24
layout: concepts
---

### Strict Mode {#strict-mode-2}

**Strict mode** is a restricted variant of JavaScript, enabled with the directive `"use strict"` at the top of a script or function, that turns silent mistakes into errors, forbids some unsafe features and makes code easier for engines to optimise.

**How to enable it:**

1. Put `"use strict";` as the first statement of a script (whole file) or of a function (that function only).
2. **ES modules** (`import`/`export`, `<script type="module">`) and **class bodies** are always in strict mode automatically, so modern code written with modules is already strict.

**What changes — the same code without and with strict mode:**

```js tab=Sloppy
function setTotal() {
  totl = 100; // typo: creates a global variable silently
}
setTotal();
console.log(typeof totl, totl);
const frozen = Object.freeze({ x: 1 });
frozen.x = 2; // fails silently
console.log(frozen.x);
function whoAmI() {
  return this === globalThis;
}
console.log(whoAmI()); // this is the global object
```

```text tab="Sloppy output"
number 100
1
true
```

```js tab=Strict
"use strict";
function setTotal() {
  totl = 100;
}
try {
  setTotal();
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
const frozen = Object.freeze({ x: 1 });
try {
  frozen.x = 2;
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
function whoAmI() {
  return this;
}
console.log(whoAmI());
try {
  "abc".extra = 1;
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
```

```text tab="Strict output"
ReferenceError: totl is not defined
TypeError: Cannot assign to read only property 'x' of object '#<Object>'
undefined
TypeError: Cannot create property 'extra' on string 'abc'
```

**Rules of strict mode:**

1. Assigning to an **undeclared variable** throws a `ReferenceError` instead of creating a global.
2. Writing to a **read-only** property, adding a property to a **non-extensible** object, or deleting a **non-deletable** property throws a `TypeError` instead of failing silently.
3. In a function called without an object, **`this` is `undefined`** instead of the global object.
4. **Duplicate parameter names** are a `SyntaxError`: `function f(a, b, a) {}` fails with "Duplicate parameter name not allowed in this context".

**Why we need it:** it catches typos and silent failures early, prevents accidental globals, makes `this` safer, and forbids features that slow engines down.

**Pitfall:** do not confuse JavaScript strict mode with TypeScript's `strict` compiler option; the second is a set of type checks.

## Interview Questions {#interview-questions}

#### What is strict mode? Why do we need it, and how do you enable it?

**Strict mode** is a restricted variant of JavaScript, enabled with the directive `"use strict"` at the top of a script or function, that turns silent mistakes into errors, forbids some unsafe features and makes code easier for engines to optimise.

Explained above: [Strict Mode](#strict-mode-2)

## References {#references}

- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — MDN Web Docs, accessed 2026-11-23
- [Strict mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
