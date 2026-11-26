---
description: JavaScript notes on Statements, Loops and Automatic Semicolon Insertion: Loops, Automatic Semicolon Insertion.
updated: 2026-11-24
layout: concepts
---

### Loops {#loops}

**JavaScript has five loops:** `for` (a counter), `while` (checks the condition first), `do...while` (runs at least once), `for...in` (the keys of an object) and `for...of` (the values of an iterable such as an array).

```js tab
const scores = [80, 65, 92];
for (let i = 0; i < scores.length; i++) {
  if (scores[i] < 70) continue;
  console.log("for", scores[i]);
}
let n = 3;
while (n > 0) {
  console.log("while", n);
  n--;
}
let m = 0;
do {
  console.log("do...while runs at least once", m);
} while (m > 0);
const user = { name: "Rahim", age: 28 };
for (const key in user) console.log("for...in", key, user[key]);
for (const s of scores) console.log("for...of", s);
```

```text tab=Output
for 80
for 92
while 3
while 2
while 1
do...while runs at least once 0
for...in name Rahim
for...in age 28
for...of 80
for...of 65
for...of 92
```

`break` stops a loop and `continue` skips to the next iteration; both work in all five loops, but **not** in `forEach`. The full `for...in` vs `for...of` comparison is on [for...in vs for...of](/software-engineering/javascript/symbols-iterators-and-generators#for-in-vs-for-of).

### Automatic Semicolon Insertion {#automatic-semicolon-insertion}

**Automatic Semicolon Insertion (ASI)** is the rule by which the JavaScript parser inserts a missing semicolon at certain line breaks; it lets you omit most semicolons, but it can also change the meaning of code, for example after `return`.

```js tab
function foo() {
  return
  {
    message: "Hello World"
  }
}
console.log(foo());
function bar() {
  return {
    message: "Hello World"
  };
}
console.log(bar());
```

```text tab=Output
undefined
{ message: 'Hello World' }
```

1. **After `return`, `break`, `continue` and `throw`**, a line break ends the statement. `foo` is read as `return;`, so it returns `undefined`, and the object below is never reached. Always start the returned value on the same line as `return`.
2. **A line that starts with `(`, `[` or a template literal** is joined to the previous line, because no semicolon is inserted there:

```js tab
const a = 1
const b = a
[1, 2].forEach((n) => console.log(n))
```

```text tab=Output
TypeError: Cannot read properties of undefined (reading 'forEach')
```

Line 2 and 3 are read as `const b = a[1, 2].forEach(…)`: `a[2]` is `undefined`, so calling `forEach` on it throws.

**Best practice:** either write semicolons everywhere, or omit them and let a formatter such as Prettier add a leading `;` before lines that start with `(` or `[`.

## Interview Questions {#interview-questions}

#### What looping structures does JavaScript have?

**JavaScript has five loops:** `for` (a counter), `while` (checks the condition first), `do...while` (runs at least once), `for...in` (the keys of an object) and `for...of` (the values of an iterable such as an array).

Explained above: [Loops](#loops)

#### What is automatic semicolon insertion, and when do you really need a semicolon?

**Automatic Semicolon Insertion (ASI)** is the rule by which the JavaScript parser inserts a missing semicolon at certain line breaks; it lets you omit most semicolons, but it can also change the meaning of code, for example after `return`.

Explained above: [Automatic Semicolon Insertion](#automatic-semicolon-insertion)

## References {#references}

- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — MDN Web Docs, accessed 2026-11-23
- [Lexical grammar: automatic semicolon insertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
