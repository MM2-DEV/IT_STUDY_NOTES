---
description: JavaScript notes on NaN, Infinity and Numbers: NaN, isNaN() vs Number.isNaN(), Infinity and isFinite(), Floating-Point Precision (0.1 + 0.2).
updated: 2026-11-24
layout: concepts
---

### NaN {#nan}

**`NaN` ("Not a Number")** is a special value of the `number` type that represents the result of an invalid or undefined numeric operation, such as `0 / 0` or `Number("abc")`; check for it with `Number.isNaN(value)`, because `NaN` is not equal to anything, not even itself.

```js tab
console.log(typeof NaN, 0 / 0, Number("abc"), Math.sqrt(-1), parseInt("hello"));
console.log(NaN === NaN, Number.isNaN(NaN), Object.is(NaN, NaN));
console.log([NaN].indexOf(NaN), [NaN].includes(NaN));
```

```text tab=Output
number NaN NaN NaN NaN
false true true
-1 true
```

1. `NaN === NaN` is `false`, so `value === NaN` can never detect it.
2. Ways to detect it: `Number.isNaN(value)`, `Object.is(value, NaN)`, or `value !== value` (only NaN is unequal to itself).
3. `indexOf` uses `===`, so it cannot find `NaN`; `includes` uses the SameValueZero algorithm, so it can.

### isNaN() vs Number.isNaN() {#isnan-vs-number-isnan}

**The global `isNaN()`** first converts its argument to a number and then checks for NaN, so it returns `true` for any value that is not numeric, such as `"hello"`; **`Number.isNaN()`** (ES2015) does no conversion and returns `true` only when the value is exactly `NaN`.

```js tab
console.log(isNaN("hello"), Number.isNaN("hello"));
console.log(isNaN(undefined), Number.isNaN(undefined));
console.log(isNaN(""), Number.isNaN(""));
console.log(isNaN(NaN), Number.isNaN(NaN));
```

```text tab=Output
true false
true false
false false
true true
```

**Tip:** prefer `Number.isNaN()`; the global `isNaN()` converts first, so `isNaN("hello")` is misleadingly `true`.

### Infinity and isFinite() {#infinity-and-isfinite}

**`Infinity`** is a special number value that is greater than every other number; it results from dividing a non-zero number by zero or from a result too large to represent, and **`Number.isFinite()`** returns `true` only for numbers that are not `Infinity`, `-Infinity` or `NaN`.

```js tab
console.log(1 / 0, -1 / 0, Number.MAX_VALUE * 2);
console.log(isFinite("42"), Number.isFinite("42"), Number.isFinite(Infinity));
```

```text tab=Output
Infinity -Infinity Infinity
true false false
```

Like `isNaN`, the global `isFinite()` converts its argument first, while `Number.isFinite()` does not; prefer `Number.isFinite()`. It is a good check that user input is a real number: `Number.isFinite(Number(input))`.

### Floating-Point Precision (0.1 + 0.2) {#floating-point-precision-0-1-0-2}

**Because JavaScript stores every number as a 64-bit binary floating-point value (IEEE 754),** and decimal fractions such as `0.1` and `0.2` cannot be represented exactly in binary, so a tiny rounding error appears: `0.1 + 0.2` is `0.30000000000000004`.

```js tab
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
console.log((0.1 + 0.2).toFixed(2), Number((0.1 + 0.2).toFixed(2)) === 0.3);
console.log((10 + 20) / 100); // work in integers (paisa / cents)
console.log(
  Number.MAX_SAFE_INTEGER,
  Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2,
);
```

```text tab=Output
0.30000000000000004
false
true
0.30 true
0.3
9007199254740991 true
```

Just as 1/3 cannot be written exactly in decimal (0.333…), 1/10 cannot be written exactly in binary. This is not a JavaScript bug; every language that uses IEEE 754 doubles (Java, Python, C) behaves the same way.

**How to handle it:**

1. **Compare with a tolerance:** `Math.abs(a - b) < Number.EPSILON` (for small numbers).
2. **Round for display:** `toFixed(2)` returns a **string** with two decimals.
3. **Use integers for money:** store amounts in the smallest unit (paisa or cents), calculate with integers, and divide only for display.
4. **Large integers:** integers are exact only up to `Number.MAX_SAFE_INTEGER` (2⁵³ − 1 = 9,007,199,254,740,991); above it, use `BigInt`. The last line shows two different integers that compare as equal.

## Interview Questions {#interview-questions}

#### What is NaN? How do you check whether a value is NaN?

**`NaN` ("Not a Number")** is a special value of the `number` type that represents the result of an invalid or undefined numeric operation, such as `0 / 0` or `Number("abc")`; check for it with `Number.isNaN(value)`, because `NaN` is not equal to anything, not even itself.

Explained above: [NaN](#nan)

#### What is the difference between isNaN() and Number.isNaN()?

**The global `isNaN()`** first converts its argument to a number and then checks for NaN, so it returns `true` for any value that is not numeric, such as `"hello"`; **`Number.isNaN()`** (ES2015) does no conversion and returns `true` only when the value is exactly `NaN`.

Explained above: [isNaN() vs Number.isNaN()](#isnan-vs-number-isnan)

#### What are Infinity and isFinite()?

**`Infinity`** is a special number value that is greater than every other number; it results from dividing a non-zero number by zero or from a result too large to represent, and **`Number.isFinite()`** returns `true` only for numbers that are not `Infinity`, `-Infinity` or `NaN`.

Explained above: [Infinity and isFinite()](#infinity-and-isfinite)

#### Why is 0.1 + 0.2 not equal to 0.3?

**Because JavaScript stores every number as a 64-bit binary floating-point value (IEEE 754),** and decimal fractions such as `0.1` and `0.2` cannot be represented exactly in binary, so a tiny rounding error appears: `0.1 + 0.2` is `0.30000000000000004`.

Explained above: [Floating-Point Precision (0.1 + 0.2)](#floating-point-precision-0-1-0-2)

## References {#references}

- [Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — MDN Web Docs (`==`, `===`, `Object.is`, SameValueZero), accessed 2026-11-23
- [NaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN) and [Number.isNaN()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN) — MDN Web Docs, accessed 2026-11-23
- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) — MDN Web Docs (IEEE 754 representation, `MAX_SAFE_INTEGER`, `EPSILON`), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
