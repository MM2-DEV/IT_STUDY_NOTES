---
description: JavaScript notes on Scope and the Scope Chain: Global, Function and Block Scope, var and let Scope Example, Lexical Scope, The Scope Chain, Variable Shadowing, Global Variables, Accidental Globals: let x = (y = 0).
updated: 2026-11-24
layout: concepts
---

### Global, Function and Block Scope {#global-function-and-block-scope}

**Scope** is the region of the code in which a variable can be accessed. JavaScript has **global scope** (accessible everywhere), **function scope** (accessible only inside the function), **block scope** (accessible only inside a `{ }` block, for `let`, `const` and `class`) and **module scope** (accessible only inside an ES module file).

```js tab
const appName = "Notes"; // global scope
function showUser() {
  const user = "Rahim"; // function scope
  if (true) {
    const role = "admin"; // block scope
    var legacy = "var ignores blocks";
    console.log(appName, user, role);
  }
  console.log(legacy);
  console.log(typeof role);
}
showUser();
console.log(typeof user);
```

```text tab=Output
Notes Rahim admin
var ignores blocks
undefined
undefined
```

`var` ignores block scope: it belongs to the nearest function (or the global scope). That is why `legacy` is visible after the `if`, while `role` is not.

### var and let Scope Example {#var-and-let-scope-example}

**The output is `10 30` and then a `ReferenceError`:** `z` is declared with `var`, so it belongs to the whole function and is visible after the `if` block, but `y` is declared with `let`, so it exists only inside the block.

```js tab
function test() {
  var x = 10;
  if (true) {
    let y = 20;
    var z = 30;
  }
  console.log(x, z);
  console.log(y);
}
test();
```

```text tab=Output
10 30
ReferenceError: y is not defined
```

### Lexical Scope {#lexical-scope}

**Lexical (static) scope** means that the scope of a variable is decided by **where the code is written** in the source file, not by where a function is called; a function can use the variables of the place in which it was defined.

```js tab
const name = "global";
function printName() {
  console.log(name); // looks where printName was WRITTEN, not where it is called
}
function caller() {
  const name = "caller";
  printName();
}
caller();
```

```text tab=Output
global
```

`printName` was written at the top level, so it sees the global `name`, even though it is called from inside `caller`. A language with **dynamic scope** would print `"caller"`; JavaScript does not work that way. (The value of `this` is the one thing that *is* decided at call time — see [How the Value of this Is Decided](/software-engineering/javascript/how-the-value-of-this-is-decided).)

### The Scope Chain {#the-scope-chain}

**The scope chain** is the list of scopes that JavaScript searches, from the innermost to the outermost (global), to find a variable: it first looks in the current scope, then in the scope that contains it, and so on; if the variable is not found anywhere, a `ReferenceError` is thrown.

```js tab
const a = "global a";
function outer() {
  const b = "outer b";
  function inner() {
    const c = "inner c";
    console.log(c, "|", b, "|", a); // inner -> outer -> global
  }
  inner();
}
outer();
try {
  console.log(c);
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
```

```text tab=Output
inner c | outer b | global a
ReferenceError: c is not defined
```

1. `inner` finds `c` in its own scope.
2. It does not find `b`, so it looks in `outer`'s scope and finds it there.
3. It does not find `a` in `outer` either, so it looks in the global scope.
4. The search goes **outwards only**: the global code cannot see `c`.

The chain is built from the lexical (written) nesting of the code, and it is what makes closures possible.

### Variable Shadowing {#variable-shadowing}

**Shadowing** happens when a variable declared in an inner scope has the same name as a variable in an outer scope; inside the inner scope the inner variable "hides" the outer one, and the outer variable is unchanged.

```js tab
let count = 1;
{
  let count = 2; // shadows the outer count inside this block
  console.log("inner", count);
}
console.log("outer", count);
```

```text tab=Output
inner 2
outer 1
```

**Illegal shadowing:** a `var` cannot shadow a `let` or `const` in an enclosing block of the same function, because `var` would be hoisted into the outer scope, where the name already exists.

```js tab
let a = 1;
{
  var a = 2;
}
```

```text tab=Output
SyntaxError: Identifier 'a' has already been declared
```

The opposite — `let` shadowing a `var` — is allowed. **Rule:** when a local and a global variable have the same name, the **local** one wins inside its scope.

### Global Variables {#global-variables}

**A global variable** is a variable declared outside every function and block (or assigned without a declaration in non-strict mode); it can be read and changed by any code in the program. In a browser, a global `var` and a function declaration also become properties of the global object `window`.

**How to avoid them:** use ES modules (each file has its own scope), `const` and `let` inside functions or blocks, strict mode, and (in old code) the [IIFE](/software-engineering/javascript/closures-and-iife#iife) pattern.

### Accidental Globals: let x = (y = 0) {#accidental-globals-let-x-y-0}

**`typeof x` is `"undefined"` and `typeof y` is `"number"`:** `x` is a local `let` variable, but `y` was never declared, so the assignment `y = 0` creates an accidental **global** variable that survives after the function returns.

```js tab
function f() {
  let x = (y = 0); // y is not declared: it becomes a global variable
  x++;
  y++;
  return x;
}
f();
console.log(typeof x, typeof y, y);
```

```text tab=Output
undefined number 1
```

The line is read as `y = 0; let x = y;`. In strict mode, `y = 0` throws `ReferenceError: y is not defined`, which is one reason to use strict mode.

## Interview Questions {#interview-questions}

#### What is scope in JavaScript? What are global, function and block scope?

**Scope** is the region of the code in which a variable can be accessed. JavaScript has **global scope** (accessible everywhere), **function scope** (accessible only inside the function), **block scope** (accessible only inside a `{ }` block, for `let`, `const` and `class`) and **module scope** (accessible only inside an ES module file).

Explained above: [Global, Function and Block Scope](#global-function-and-block-scope)

#### What is the output of this var and let code?

**The output is `10 30` and then a `ReferenceError`:** `z` is declared with `var`, so it belongs to the whole function and is visible after the `if` block, but `y` is declared with `let`, so it exists only inside the block.

Explained above: [var and let Scope Example](#var-and-let-scope-example)

#### What is lexical scope?

**Lexical (static) scope** means that the scope of a variable is decided by **where the code is written** in the source file, not by where a function is called; a function can use the variables of the place in which it was defined.

Explained above: [Lexical Scope](#lexical-scope)

#### What is the scope chain?

**The scope chain** is the list of scopes that JavaScript searches, from the innermost to the outermost (global), to find a variable: it first looks in the current scope, then in the scope that contains it, and so on; if the variable is not found anywhere, a `ReferenceError` is thrown.

Explained above: [The Scope Chain](#the-scope-chain)

#### What is variable shadowing? What is illegal shadowing?

**Shadowing** happens when a variable declared in an inner scope has the same name as a variable in an outer scope; inside the inner scope the inner variable "hides" the outer one, and the outer variable is unchanged.

Explained above: [Variable Shadowing](#variable-shadowing)

#### What are global variables, and what problems do they cause?

**A global variable** is a variable declared outside every function and block (or assigned without a declaration in non-strict mode); it can be read and changed by any code in the program. In a browser, a global `var` and a function declaration also become properties of the global object `window`.

Explained above: [Global Variables](#global-variables)

#### What is the output of let x = (y = 0)?

**`typeof x` is `"undefined"` and `typeof y` is `"number"`:** `x` is a local `let` variable, but `y` was never declared, so the assignment `y = 0` creates an accidental **global** variable that survives after the function returns.

Explained above: [Accidental Globals: let x = (y = 0)](#accidental-globals-let-x-y-0)

## References {#references}

- [Scope](https://developer.mozilla.org/en-US/docs/Glossary/Scope) — MDN Web Docs, accessed 2026-11-23
- [globalThis](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
