---
description: JavaScript notes on Equality and Type Coercion: == vs ===, Object.is(), Type Coercion: Implicit and Explicit Conversion, Truthy and Falsy Values, Coercion Output Examples, Number Objects vs Number Primitives.
updated: 2026-11-24
layout: concepts
---

### == vs === {#equal-vs-equal}

**`==` (loose equality)** converts the two values to a common type before comparing them, while **`===` (strict equality)** compares both the value and the type without any conversion, so values of different types are never equal.

```js tab
console.log(5 == "5", 5 === "5");
console.log(0 == false, 0 === false);
console.log("" == 0, null == undefined, null == 0);
console.log(NaN == NaN, [1, 2] == "1,2");
const a = { id: 1 },
  b = { id: 1 };
console.log(a == b, a === b, a === a);
```

```text tab=Output
true false
true false
true true false
false true
false false true
```

**How `==` converts (the main rules):**

1. If both values have the **same type**, `==` behaves exactly like `===`.
2. `null` and `undefined` are equal to **each other** and to nothing else (so `null == 0` is `false`).
3. A **boolean** is converted to a number first (`false` → `0`, `true` → `1`).
4. A **string** compared with a number is converted to a number (`"5"` → `5`, `""` → `0`).
5. An **object** compared with a primitive is converted to a primitive (an array becomes a string: `[1, 2]` → `"1,2"`).
6. `NaN` is not equal to anything, not even itself.

**Tip:** use `===` everywhere except `value == null`. **Follow-up:** "Are two objects with the same content equal?" — No: `{ id: 1 } === { id: 1 }` is `false`, because objects are compared by **reference**, not by content. To compare content, compare the properties or use a deep-equal function.

### Object.is() {#object-is}

**`Object.is(a, b)`** checks whether two values are the same value; it works like `===` except for two special cases: `Object.is(NaN, NaN)` is `true`, and `Object.is(0, -0)` is `false`.

```js tab
console.log(NaN === NaN, Object.is(NaN, NaN));
console.log(0 === -0, Object.is(0, -0));
console.log(Object.is("a", "a"), Object.is({}, {}));
```

```text tab=Output
false true
true false
true false
```

React uses `Object.is` to decide whether state or a dependency has changed.

### Type Coercion: Implicit and Explicit Conversion {#type-coercion-implicit-and-explicit-conversion}

**Type coercion** is the automatic conversion of a value from one type to another — for example, from a string to a number — when an operator or function receives a value of a type it does not expect. When JavaScript does it automatically it is **implicit** conversion; when the programmer does it with `Number()`, `String()` or `Boolean()` it is **explicit** conversion.

```js tab
// Implicit (automatic) conversion
console.log("5" * 2, "5" + 2, "5" - 2, true + 1, [] + {}, "3" > 2);
// Explicit conversion
console.log(
  Number("42"),
  Number(""),
  Number("12px"),
  parseInt("12px"),
  parseFloat("3.5kg"),
);
console.log(
  String(123),
  (123).toString(),
  Boolean(""),
  Boolean("0"),
  !!"hello",
);
```

```text tab=Output
10 52 3 2 [object Object] true
42 0 NaN 12 3.5
123 123 false true true
```

1. **`+` with a string** joins (concatenates): `"5" + 2` is `"52"`. If either operand is a string, `+` converts the other one to a string.
2. **`-`, `*`, `/` and `%`** always convert to numbers: `"5" - 2` is `3`.
3. **Comparison operators** (`>`, `<`) convert strings to numbers when the other value is a number.
4. **`Number("12px")` is `NaN`**, while `parseInt("12px")` is `12`: `Number` needs the whole string to be numeric, while `parseInt` and `parseFloat` read digits until the first invalid character.

### Truthy and Falsy Values {#truthy-and-falsy-values}

**A falsy value** is a value that becomes `false` when it is converted to a boolean (for example in an `if`); JavaScript has exactly eight falsy values — `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN` — and **every other value is truthy**.

```js tab
const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log(falsy.map(Boolean).join(" "));
const truthy = ["0", "false", " ", [], {}, function () {}, -1, Infinity];
console.log(truthy.map(Boolean).join(" "));
const count = 0;
console.log(count || 10, count ?? 10);
```

```text tab=Output
false false false false false false false false
true true true true true true true true
10 0
```

1. **Surprising truthy values:** the string `"0"`, the string `"false"`, a string with a space, an **empty array** `[]` and an **empty object** `{}`.
2. **`!!value`** converts any value to its boolean: `!!"hello"` is `true` (the first `!` converts and negates, the second negates back).
3. **Pitfall:** `count || 10` replaces a valid `0` with `10`, because `0` is falsy. Use `count ?? 10`, which replaces only `null` and `undefined`.

### Coercion Output Examples {#coercion-output-examples}

**These output questions all follow two rules:** `+` joins strings as soon as one operand is a string (it is evaluated from left to right), and the other arithmetic and comparison operators convert their operands to numbers.

```js tab
console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
console.log(10 + "10", 10 - "10");
console.log("2" * "3", "10" / "2", "a" * 2);
console.log(1 < 2 < 3, 3 > 2 > 1);
```

```text tab=Output
33
123
1010 0
6 5 NaN
true false
```

1. `1 + 2 + "3"`: `1 + 2` is `3` first, then `3 + "3"` is `"33"`.
2. `"1" + 2 + 3`: `"1" + 2` is `"12"`, then `"12" + 3` is `"123"`.
3. `10 - "10"` is `0`, because `-` converts `"10"` to a number.
4. `"a" * 2` is `NaN`, because `"a"` is not a number.
5. `1 < 2 < 3` is `(1 < 2) < 3` → `true < 3` → `1 < 3` → `true`. `3 > 2 > 1` is `(3 > 2) > 1` → `true > 1` → `1 > 1` → `false`.

```js tab
console.log([0] == false);
if ([0]) console.log("[0] is truthy");
console.log([1, 2, 3] == "1,2,3");
console.log([1, 2] + [3, 4]);
console.log([] + [], ![] + [], ["a"] + ["b"]);
console.log(+"Hello", +null, +undefined, +false, +"", +"  42  ");
```

```text tab=Output
true
[0] is truthy
true
1,23,4
 false ab
NaN 0 NaN 0 0 42
```

1. `[0] == false`: `false` → `0`, `[0]` → `"0"` → `0`, so `0 == 0` is `true`. But `if ([0])` tests truthiness, and every array is truthy. This shows why `==` is confusing.
2. `[1, 2, 3] == "1,2,3"` is `true`, because the array is converted to the string `"1,2,3"`.
3. `[1, 2] + [3, 4]`: both arrays become strings, `"1,2"` + `"3,4"` = `"1,23,4"`.
4. `[] + []` is the empty string; `![]` is `false` (an array is truthy), so `![] + []` is `"false"`.
5. The unary `+` converts to a number: `+null` is `0`, `+undefined` is `NaN`, `+""` is `0`, and spaces around a number are ignored.

### Number Objects vs Number Primitives {#number-objects-vs-number-primitives}

**`new Number(10)` creates an object, not a primitive number,** so `new Number(10) === 10` is `false` (different types), `new Number(10) == 10` is `true` (the object is converted), and even `new Number(0)` is truthy because every object is truthy.

```js tab
const a = new Number(10);
console.log(typeof a, a === 10, a == 10);
const zero = new Number(0);
console.log(zero ? "If" : "Else");
```

```text tab=Output
object false true
If
```

**Rule:** never create wrapper objects with `new Number()`, `new String()` or `new Boolean()`. Use `Number(value)` **without** `new` to convert a value to a primitive number.

## Interview Questions {#interview-questions}

#### What is the difference between == and ===?

**`==` (loose equality)** converts the two values to a common type before comparing them, while **`===` (strict equality)** compares both the value and the type without any conversion, so values of different types are never equal.

Explained above: [== vs ===](#equal-vs-equal)

#### What does Object.is() do, and how is it different from ===?

**`Object.is(a, b)`** checks whether two values are the same value; it works like `===` except for two special cases: `Object.is(NaN, NaN)` is `true`, and `Object.is(0, -0)` is `false`.

Explained above: [Object.is()](#object-is)

#### What is type coercion? What is the difference between implicit and explicit conversion?

**Type coercion** is the automatic conversion of a value from one type to another — for example, from a string to a number — when an operator or function receives a value of a type it does not expect. When JavaScript does it automatically it is **implicit** conversion; when the programmer does it with `Number()`, `String()` or `Boolean()` it is **explicit** conversion.

Explained above: [Type Coercion: Implicit and Explicit Conversion](#type-coercion-implicit-and-explicit-conversion)

#### What are truthy and falsy values?

**A falsy value** is a value that becomes `false` when it is converted to a boolean (for example in an `if`); JavaScript has exactly eight falsy values — `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN` — and **every other value is truthy**.

Explained above: [Truthy and Falsy Values](#truthy-and-falsy-values)

#### What is the output of these coercion questions?

**These output questions all follow two rules:** `+` joins strings as soon as one operand is a string (it is evaluated from left to right), and the other arithmetic and comparison operators convert their operands to numbers.

Explained above: [Coercion Output Examples](#coercion-output-examples)

#### Is new Number(10) equal to 10?

**`new Number(10)` creates an object, not a primitive number,** so `new Number(10) === 10` is `false` (different types), `new Number(10) == 10` is `true` (the object is converted), and even `new Number(0)` is truthy because every object is truthy.

Explained above: [Number Objects vs Number Primitives](#number-objects-vs-number-primitives)

## References {#references}

- [Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — MDN Web Docs (`==`, `===`, `Object.is`, SameValueZero), accessed 2026-11-23
- [Type coercion](https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion) and [Falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) — MDN Web Docs, accessed 2026-11-23
- [NaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN) — MDN Web Docs, accessed 2026-11-23
- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) — MDN Web Docs (IEEE 754 representation, `MAX_SAFE_INTEGER`, `EPSILON`), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. sudheerj (question 362) says that all falsy values become `0` with the unary plus; `+undefined` and `+NaN` give `NaN` (verified above).
