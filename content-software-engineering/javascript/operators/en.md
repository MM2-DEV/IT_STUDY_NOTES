---
description: JavaScript notes on Operators: Postfix and Prefix Increment, typeof vs instanceof, Logical Operators &&, || and ??.
updated: 2026-11-24
layout: concepts
---

### Postfix and Prefix Increment {#postfix-and-prefix-increment}

**Both add 1 to the variable,** but the **postfix** form `x++` returns the old value and then increments, while the **prefix** form `++x` increments first and returns the new value.

```js tab
let x = 5;
const a = x++; // returns the old value, then increments
console.log(a, x);
let y = 5;
const b = ++y; // increments, then returns the new value
console.log(b, y);
```

```text tab=Output
5 6
6 6
```

The difference matters only when the result is used in the same expression. The same rule applies to `x--` and `--x`.

### typeof vs instanceof {#typeof-vs-instanceof}

**`typeof`** returns a string with the primitive type of a value (`"number"`, `"string"`, `"object"`, `"function"` …), while **`instanceof`** checks whether an object was created by a particular class or constructor, by looking for that constructor's `prototype` in the object's prototype chain, and returns `true` or `false`.

```js tab
class Animal {}
class Dog extends Animal {}
const d = new Dog();
console.log(
  typeof d,
  d instanceof Dog,
  d instanceof Animal,
  d instanceof Object,
);
console.log(
  typeof [],
  [] instanceof Array,
  typeof "hi",
  "hi" instanceof String,
);
console.log(typeof null, null instanceof Object, typeof function () {});
```

```text tab=Output
object true true true
object true string false
object false function
```

| Basis | `typeof` | `instanceof` |
| --- | --- | --- |
| Returns | `typeof` returns a string such as `"number"` or `"object"`. | `instanceof` returns `true` or `false`. |
| Works on | `typeof` works on every value, including primitives. | `instanceof` works only on objects; for primitives it returns `false`. |
| Arrays | `typeof []` is `"object"`, so it cannot detect arrays. | `[] instanceof Array` is `true`. |
| Inheritance | `typeof` knows nothing about classes or inheritance. | `instanceof` follows inheritance, so a `Dog` is also an `Animal`. |

**Pitfall:** `instanceof` can fail across iframes or windows, because each has its own `Array` constructor; `Array.isArray()` works everywhere.

### Logical Operators &&, || and ?? {#logical-operators-and-or-and-nullish}

**`&&`, `||` and `??` do not always return booleans: they return one of their operands.** `&&` returns the first falsy operand (or the last one), `||` returns the first truthy operand (or the last one), and `??` returns the right side only when the left side is `null` or `undefined`. All three **short-circuit**: the right side is not evaluated when the left side already decides the result.

```js tab
console.log(true && "hi", true && "hi" && 1, true && "" && 0);
console.log(0 || "default", "" || null || "last", "first" || "second");
console.log(null ?? "default", 0 ?? "default", "" ?? "default");
const user = null;
user && console.log("never runs"); // short-circuit: right side skipped
console.log(user?.name ?? "guest");
```

```text tab=Output
hi 1
default last first
default 0
guest
```

1. `true && "" && 0` stops at `""` (the first falsy value) and returns it, so an empty string is printed.
2. `"" || null || "last"` finds no truthy value before the end, so it returns the last operand.
3. `0 ?? "default"` returns `0`, because `0` is not `null` or `undefined`.
4. **Short-circuit uses:** `user && user.save()` calls `save` only if `user` exists; `options.retries || 3` gives a default (but use `??` when `0` is a valid value).
5. `??` cannot be mixed directly with `&&` or `||` without brackets: `a || b ?? c` is a `SyntaxError`.

## Interview Questions {#interview-questions}

#### What is the difference between x++ and ++x?

**Both add 1 to the variable,** but the **postfix** form `x++` returns the old value and then increments, while the **prefix** form `++x` increments first and returns the new value.

Explained above: [Postfix and Prefix Increment](#postfix-and-prefix-increment)

#### What is the difference between typeof and instanceof?

**`typeof`** returns a string with the primitive type of a value (`"number"`, `"string"`, `"object"`, `"function"` …), while **`instanceof`** checks whether an object was created by a particular class or constructor, by looking for that constructor's `prototype` in the object's prototype chain, and returns `true` or `false`.

Explained above: [typeof vs instanceof](#typeof-vs-instanceof)

#### How do the logical operators &&, || and ?? work?

**`&&`, `||` and `??` do not always return booleans: they return one of their operands.** `&&` returns the first falsy operand (or the last one), `||` returns the first truthy operand (or the last one), and `??` returns the right side only when the left side is `null` or `undefined`. All three **short-circuit**: the right side is not evaluated when the left side already decides the result.

Explained above: [Logical Operators &&, || and ??](#logical-operators-and-or-and-nullish)

## References {#references}

- [Falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) — MDN Web Docs, accessed 2026-11-23
- [instanceof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof) — MDN Web Docs, accessed 2026-11-23
- [Nullish coalescing operator (??)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
