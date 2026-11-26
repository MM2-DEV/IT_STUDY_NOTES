---
description: JavaScript variables explained step by step - what a variable is, var, let and const, scope, hoisting and the Temporal Dead Zone, redeclaring and reassigning, const with objects, undefined vs null, and undeclared variables.
updated: 2026-11-25
layout: concepts
---

### Variables in JavaScript {#variables-in-javascript}

To understand variables in JavaScript, we look at these concepts one by one:

1. **What a variable is.**
2. **The three keywords** — `var`, `let` and `const`.
3. **Scope** — where a variable can be used.
4. **Hoisting and the Temporal Dead Zone** — what happens before the declaration line.
5. **Redeclaring and reassigning** — what each keyword allows.
6. **The classic loop question** — why `let` and `var` behave differently.
7. **`const` and objects** — and what `Object.freeze()` adds.
8. **`undefined` and `null`** — two kinds of "no value".
9. **Undeclared and undefined variables.**

#### 1. What Is a Variable? {#what-is-a-variable}

**A variable** is a named place in memory that stores a value, so the program can use and change that value later by its name.

Think of a variable as a **labelled box**: the label is the variable's name, and the box holds a value. You create the box once (the **declaration**) and can then read or replace what is inside.

```js tab
let city = "Dhaka";
console.log(city);

city = "Sylhet"; // the same variable gets a new value
console.log(city);
```

```text tab=Output
Dhaka
Sylhet
```

1. `let city = "Dhaka"` **declares** a variable named `city` and **assigns** it the value `"Dhaka"`.
2. `console.log(city)` reads the value: `Dhaka`.
3. `city = "Sylhet"` puts a new value in the same variable, so the next read prints `Sylhet`.

#### 2. What Are var, let and const? {#var-let-and-const}

**`var`, `let` and `const`** are the three keywords that declare a variable in JavaScript; they differ in **where** the variable can be used (scope), **when** it can be used (hoisting), and **whether** it can be declared again or given a new value.

1. **`var`** — the original keyword from the first version of JavaScript (1995).
2. **`let`** — added in ES2015 for variables whose value will change.
3. **`const`** — added in ES2015 for variables whose value will not be replaced.

The next three parts explain the three differences one by one.

| Basis | `var` | `let` | `const` |
| --- | --- | --- | --- |
| Scope | `var` belongs to the whole function. | `let` belongs to the nearest `{ }` block. | `const` belongs to the nearest `{ }` block. |
| Before its line | Reading a `var` early gives `undefined`. | Reading a `let` early throws a `ReferenceError`. | Reading a `const` early throws a `ReferenceError`. |
| Declare again | A `var` can be declared again. | A `let` cannot be declared again in the same scope. | A `const` cannot be declared again in the same scope. |
| New value | A `var` can get a new value. | A `let` can get a new value. | A `const` cannot get a new value. |

#### 3. What Is Scope? Where Can a Variable Be Used? {#scope-of-var-let-and-const}

**Scope** is the part of the program in which a variable exists and can be used.

1. **Function scope:** a `var` belongs to the whole function it is declared in, even if it is written inside an `if` or a loop.
2. **Block scope:** a `let` or `const` belongs only to the nearest pair of curly braces `{ }` — an `if` block, a loop, or a function body.

```js tab
function showScope() {
  if (true) {
    var a = "var";
    let b = "let";
    const c = "const";
  }

  console.log(a); // var: visible in the whole function
  console.log(typeof b); // let: only inside the if block
  console.log(typeof c); // const: only inside the if block
}

showScope();
```

```text tab=Output
var
undefined
undefined
```

![Inside showScope, the if block contains var a, let b and const c. var a is visible in the whole function, so console.log(a) prints "var"; let b and const c exist only inside the block, so outside it typeof b is "undefined"](/diagrams/software-engineering/js-var-let-scope.svg)

1. `a`, `b` and `c` are all declared inside the `if` block.
2. `a` is a `var`, so it belongs to the whole `showScope` function: outside the block it still prints `var`.
3. `b` and `c` belong only to the `if` block: outside it they do not exist, so `typeof b` and `typeof c` are `"undefined"` (reading `b` directly would throw a `ReferenceError`).

**Why it matters:** block scope keeps a variable close to where it is used, so it cannot be changed by accident in another part of the function.

#### 4. What Are Hoisting and the Temporal Dead Zone? {#hoisting-and-tdz}

**Hoisting** is JavaScript's behaviour of creating every variable before the code runs, so that a variable already exists before its declaration line; a `var` starts as `undefined`, while a `let` or `const` cannot be used until its line runs (the **Temporal Dead Zone**, TDZ).

```js tab
console.log(price); // var: already exists, value undefined

var price = 100;

try {
  console.log(tax); // let: exists, but cannot be used yet
} catch (error) {
  console.log(error.name + ": " + error.message);
}

let tax = 5;
```

```text tab=Output
undefined
ReferenceError: Cannot access 'tax' before initialization
```

1. Before any line runs, JavaScript creates `price` and sets it to `undefined`, and creates `tax` but leaves it **uninitialised**.
2. Line 1 reads `price` and gets `undefined` — no error, but a silent bug.
3. Reading `tax` before `let tax = 5` throws a `ReferenceError`, because `tax` is still in the Temporal Dead Zone.

The TDZ is useful: it turns "used before it has a value" into a clear error instead of a hidden `undefined`. Hoisting in depth: [Hoisting and the Temporal Dead Zone](/software-engineering/javascript/hoisting-and-the-temporal-dead-zone).

#### 5. Can a Variable Be Declared Again or Given a New Value? {#redeclaring-and-reassigning}

**Redeclaring** means declaring the same name again; **reassigning** means giving an existing variable a new value with `=`.

```js tab
var x = 1;
var x = 2; // var can be declared again
console.log(x);

let y = 1;
y = 2; // let can get a new value
console.log(y);

const z = 1;

try {
  z = 2; // const cannot get a new value
} catch (error) {
  console.log(error.name + ": " + error.message);
}
```

```text tab=Output
2
2
TypeError: Assignment to constant variable.
```

1. `var x` is declared twice without any error — easy to overwrite a variable by mistake.
2. `let y` gets a new value with `y = 2`.
3. `const z` cannot get a new value: `z = 2` throws a `TypeError`.
4. Declaring a `let` (or `const`) twice in the same scope is not allowed at all: `let y = 1; let y = 2;` stops the whole script with `SyntaxError: Identifier 'y' has already been declared`, before any line runs.

#### 6. Why Do var and let Behave Differently in a Loop? {#var-and-let-in-a-loop}

This is a classic interview question. Each loop schedules three callbacks with `setTimeout`; the callbacks run after the loop has finished.

```js tab
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var", i);
  });
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log("let", j);
  });
}
```

```text tab=Output
var 3
var 3
var 3
let 0
let 1
let 2
```

1. With `var`, there is **one** `i` for the whole loop. When the callbacks finally run, the loop has ended and `i` is `3`, so all three print `3`.
2. With `let`, every loop iteration gets its **own** `j` (block scope), so each callback remembers its own value: `0`, `1`, `2`.

How the callbacks remember the values is explained on [setTimeout in a Loop with var and let](/software-engineering/javascript/closures-and-iife#settimeout-in-a-loop-with-var-and-let).

#### 7. Does const Make an Object Unchangeable? {#const-vs-object-freeze}

**No: `const` only stops the variable from getting a new value; if the value is an object, the object itself can still be changed.** To stop changes to the object, use `Object.freeze()`.

```js tab
const user = { name: "Rahim", age: 30 };

user.age = 25; // allowed: we change the object, not the variable
console.log(user.age);

try {
  user = { name: "Karim" }; // not allowed: a new value for the variable
} catch (error) {
  console.log(error.name + ": " + error.message);
}
```

```text tab=Output
25
TypeError: Assignment to constant variable.
```

1. `user` holds a **reference** to an object (see [Data Types](/software-engineering/javascript/data-types#primitive-vs-non-primitive)).
2. `user.age = 25` changes the object — allowed.
3. `user = { … }` tries to put a new object in the variable — not allowed for a `const`.

**`Object.freeze()`** makes the object itself read-only, but only one level deep (it is **shallow**):

```js tab
"use strict";

const settings = Object.freeze({
  theme: "dark",
  address: { city: "Dhaka" },
});

try {
  settings.theme = "light"; // the frozen object cannot change
} catch (error) {
  console.log(error.name + ": " + error.message);
}

settings.address.city = "Sylhet"; // nested object: still changeable
console.log(settings.theme, settings.address.city);
```

```text tab=Output
TypeError: Cannot assign to read only property 'theme' of object '#<Object>'
dark Sylhet
```

1. Changing `settings.theme` throws a `TypeError` in strict mode (outside strict mode the change is silently ignored).
2. The nested `address` object is not frozen, so its `city` can still change. To freeze every level, freeze each nested object too (a "deep freeze").

#### 8. What Is the Difference Between undefined and null? {#undefined-vs-null}

**`undefined`** means a value is missing because nothing was assigned — JavaScript sets it automatically; **`null`** is a value a programmer assigns on purpose to mean "no value" or "empty".

JavaScript gives `undefined` in four common situations:

```js tab
let score;
const user = { name: "Rahim" };

function show(value) {
  return value;
}

function noReturn() {}

console.log(score); // 1. declared, no value
console.log(user.age); // 2. property that does not exist
console.log(show()); // 3. argument not passed
console.log(noReturn()); // 4. function without return

let selectedItem = null; // set on purpose: "no item selected"
console.log(selectedItem);
```

```text tab=Output
undefined
undefined
undefined
undefined
null
```

They also behave differently in a few places:

```js tab
console.log(typeof undefined);
console.log(typeof null);

console.log(null == undefined);
console.log(null === undefined);

console.log(Number(undefined));
console.log(Number(null));

console.log(JSON.stringify({ a: undefined, b: null }));
```

```text tab=Output
undefined
object
true
false
NaN
0
{"b":null}
```

1. `typeof null` is `"object"` — an old bug in JavaScript (see [Data Types](/software-engineering/javascript/data-types#checking-the-type-with-typeof)).
2. `null == undefined` is `true` (loose equality treats them as equal), but `null === undefined` is `false` (different types).
3. As numbers, `undefined` becomes `NaN` and `null` becomes `0`.
4. `JSON.stringify` drops a property whose value is `undefined`, but keeps `null`.

**Tip:** `value == null` checks for both `null` and `undefined` in one test, and `value ?? "default"` gives a default value only for these two.

#### 9. What Is the Difference Between Undeclared and Undefined Variables? {#undeclared-vs-undefined-variables}

**An undefined variable** has been declared but has no value yet, so reading it gives `undefined`; **an undeclared variable** has never been declared at all, so reading it throws a `ReferenceError`.

```js tab
let declared;
console.log(declared); // declared, but no value

console.log(typeof notDeclared); // typeof does not throw

try {
  console.log(notDeclared); // never declared anywhere
} catch (error) {
  console.log(error.name + ": " + error.message);
}
```

```text tab=Output
undefined
undefined
ReferenceError: notDeclared is not defined
```

1. `declared` exists, so reading it gives `undefined`.
2. `typeof` is safe even for a name that was never declared: it returns `"undefined"`.
3. Reading `notDeclared` directly throws `ReferenceError: notDeclared is not defined`.

**Pitfall:** outside strict mode, *assigning* to an undeclared name (`total = 100`) silently creates a global variable. Strict mode turns this into a `ReferenceError` (see [Strict Mode](/software-engineering/javascript/strict-mode)).

#### 10. Important Points to Remember {#important-points-to-remember}

1. A variable is a named place that stores a value.
2. `var` is function-scoped; `let` and `const` are block-scoped.
3. A `var` can be read before its line (as `undefined`); a `let` or `const` cannot (Temporal Dead Zone).
4. `var` can be declared again; `let` and `const` cannot. `const` also cannot get a new value.
5. `const` does not freeze an object; `Object.freeze()` does, one level deep.
6. `undefined` = not assigned (set by JavaScript); `null` = empty on purpose (set by the programmer).
7. **Best practice:** use `const` by default, `let` when the value must change, and never `var` in new code.

## Interview Questions {#interview-questions}

#### What is the difference between var, let and const?

**`var`** is function-scoped, hoisted with the value `undefined`, and can be redeclared; **`let`** and **`const`** (ES2015) are block-scoped and are in the Temporal Dead Zone until their declaration line; `let` can be reassigned, while `const` cannot.

Explained above: [What Are var, let and const?](#var-let-and-const)

#### Does const make a value immutable? What is the difference between const and Object.freeze()?

**No: `const` only prevents the variable from being reassigned to another value; the object it points to can still be changed.** `Object.freeze()` makes the object itself unchangeable, but only one level deep (it is shallow).

Explained above: [Does const Make an Object Unchangeable?](#const-vs-object-freeze)

#### What is the difference between undefined and null?

**`undefined`** means a value is missing because it was never assigned — JavaScript gives it automatically — while **`null`** is a value that a programmer assigns on purpose to mean "no value" or "empty".

Explained above: [What Is the Difference Between undefined and null?](#undefined-vs-null)

#### What is the difference between undeclared and undefined variables?

**An undefined variable** has been declared but has no value yet, so reading it gives `undefined`; **an undeclared variable** has never been declared at all, so reading it throws a `ReferenceError`.

Explained above: [What Is the Difference Between Undeclared and Undefined Variables?](#undeclared-vs-undefined-variables)

## References {#references}

- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) and [var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var) — MDN Web Docs, accessed 2026-11-25
- [Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze) — MDN Web Docs, accessed 2026-11-25
- [JavaScript data types and data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures) — MDN Web Docs (undefined and null), accessed 2026-11-25
- [typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) — MDN Web Docs, accessed 2026-11-25
- [Strict mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) — MDN Web Docs, accessed 2026-11-25
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
