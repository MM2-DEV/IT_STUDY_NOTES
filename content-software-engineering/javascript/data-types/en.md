---
description: JavaScript data types explained step by step - what a data type is, the seven primitive types, the object type, how primitives and objects are stored and copied, checking types with typeof, and wrapper objects.
updated: 2026-11-24
layout: concepts
---

### Data Types in JavaScript {#data-types-in-javascript}

To understand data types in JavaScript, we look at these concepts one by one:

1. **What a data type is** — and why it matters.
2. **Primitive types** — the seven simple types.
3. **The object type** — objects, arrays and functions.
4. **Primitive vs non-primitive** — how they are copied and compared.
5. **Checking the type with `typeof`** — including the famous `null` bug.
6. **Wrapper objects** — how a primitive like `"abc"` can have `.length`.

#### 1. What Is a Data Type? {#what-is-a-data-type}

**A data type** is the kind of value a piece of data is — a number, a piece of text, true/false, and so on.

The type decides **what you can do with a value**. The same operator can do different things for different types:

```js tab
let age = 25;
let name = "Rahim";
console.log(age + 5); // number: + adds
console.log(name + 5); // string: + joins text
```

```text tab=Output
30
Rahim5
```

1. `age` holds a **number**, so `age + 5` is addition: `30`.
2. `name` holds a **string** (text), so `name + 5` joins the text: `"Rahim5"`.

JavaScript is **dynamically typed**: you do not write the type when you create a variable; the type belongs to the **value**, and the same variable can later hold a value of another type.

JavaScript has **8 data types**: **7 primitive types** and **1 non-primitive type** (`object`).

#### 2. Primitive Types {#primitive-types}

**A primitive** is a simple, single value that is not an object and has no properties of its own; primitives cannot be changed (they are **immutable**).

The seven primitive types:

1. **`number`** — every number, whole or decimal: `42`, `3.14`, and the special values `NaN` and `Infinity`.
2. **`string`** — text in quotes: `"hello"`, `'Rahim'`, `` `Hi ${name}` ``.
3. **`boolean`** — only `true` or `false`.
4. **`undefined`** — a variable that has been declared but given no value.
5. **`null`** — "no value", set on purpose by the programmer.
6. **`bigint`** — whole numbers of any size, written with `n`: `10n` (added in ES2020).
7. **`symbol`** — a unique value, often used as a unique object key: `Symbol("id")` (added in ES2015).

```js tab
let score; // declared, no value yet
console.log(typeof 42); // number
console.log(typeof "hello"); // string
console.log(typeof true); // boolean
console.log(typeof score); // undefined
console.log(typeof null); // null — but typeof says "object" (see below)
console.log(typeof 10n); // bigint
console.log(typeof Symbol("id")); // symbol
```

```text tab=Output
number
string
boolean
undefined
object
bigint
symbol
```

Every type prints its own name except `null`, which prints `"object"` — this is explained in part 5.

#### 3. The Object Type {#the-object-type}

**An object** is a collection of related values stored as **key–value pairs** (properties); everything in JavaScript that is not a primitive is an object.

Arrays and functions are special kinds of objects:

```js tab
const user = { name: "Rahim", age: 25 }; // object
const scores = [90, 85, 70]; // array (an object)

// function (an object)
function greet() {
  return "Hi";
}

console.log(typeof user, typeof scores, typeof greet);
console.log(Array.isArray(scores));
```

```text tab=Output
object object function
true
```

1. A plain object and an array both give `"object"` with `typeof`.
2. A function gives `"function"` — a special case, although functions are objects too.
3. To check for an array, use `Array.isArray(value)`.

Other built-in objects include `Date`, `Map`, `Set` and `RegExp`.

#### 4. Primitive vs Non-Primitive {#primitive-vs-non-primitive}

The most important difference is **what is copied** when you assign a value to another variable:

1. **A primitive is copied by value:** the new variable gets its **own copy** of the value.
2. **An object is copied by reference:** the new variable gets a **reference** (an address) to the **same** object; no new object is made.

![Left: let a = 10; let b = a; b = 20 — a and b hold separate values 10 and 20. Right: user2 = user1 — both variables point to the same object in the heap, so changing user2.name changes what user1 sees](/diagrams/software-engineering/js-primitive-vs-reference.svg)

```js tab
// Primitive: the value is copied
let a = 10;
let b = a;
b = 20;
console.log(a, b);

// Object: the reference is copied
const user1 = { name: "Rahim" };
const user2 = user1;
user2.name = "Karim";
console.log(user1.name, user2.name);

// Comparison
console.log("hi" === "hi");
console.log({ x: 1 } === { x: 1 });
console.log(user1 === user2);
```

```text tab=Output
10 20
Karim Karim
true
false
true
```

What happens, step by step:

1. `let b = a` copies the value `10` into `b`; changing `b` to `20` does not touch `a`.
2. `const user2 = user1` copies only the reference, so `user1` and `user2` point to the same object.
3. `user2.name = "Karim"` changes that one object, so `user1.name` is also `"Karim"`.
4. Primitives are **compared by value**: `"hi" === "hi"` is `true`.
5. Objects are **compared by reference**: two separate objects with the same content are not equal (`false`), but two references to the same object are (`true`).

| Basis | Primitive | Object (non-primitive) |
| --- | --- | --- |
| Value | A primitive is a single simple value. | An object is a collection of properties. |
| Can it change? | A primitive is immutable: it can only be replaced. | An object is mutable: its properties can be changed. |
| Copying | Assigning a primitive copies the value. | Assigning an object copies the reference. |
| Comparison | Primitives are compared by value. | Objects are compared by reference. |

**Why it matters:** if you pass an object to a function and the function changes it, the caller's object changes too — both refer to the same object. In React and Redux this is why state is updated by creating a **new** object instead of changing the old one.

#### 5. Checking the Type with typeof {#checking-the-type-with-typeof}

**The `typeof` operator** returns a string with the type of a value: `"number"`, `"string"`, `"boolean"`, `"undefined"`, `"bigint"`, `"symbol"`, `"function"` or `"object"`.

It has one famous mistake: **`typeof null` is `"object"`**, although `null` is a primitive. This is a bug from the first version of JavaScript (1995); it was never fixed because fixing it would break existing websites.

```js tab
const value = null;
console.log(typeof value); // the old bug
console.log(value === null); // the correct check

const isObject = (v) => typeof v === "object" && v !== null;
console.log(isObject(null), isObject({}), isObject([]));
```

```text tab=Output
object
true
false true true
```

1. To check for `null`, use `value === null`.
2. To check for a real object, use `typeof value === "object" && value !== null`.
3. To check for an array, use `Array.isArray(value)`, because `typeof []` is also `"object"`.

#### 6. Wrapper Objects: How "abc".length Works {#wrapper-objects-how-abc-length-works}

**A wrapper object** is a temporary object (`String`, `Number`, `Boolean`, `BigInt` or `Symbol`) that JavaScript creates automatically when you use a property or method on a primitive; this is called **auto-boxing**.

A primitive has no properties, yet `"hello".length` works. This is what happens:

```js tab
const s = "hello";
console.log(s.length); // 5 — a temporary String wrapper is used
console.log(s.toUpperCase()); // HELLO — a new string; s is unchanged
console.log(s);
console.log(typeof s, typeof new String("hello"));
```

```text tab=Output
5
HELLO
hello
string object
```

1. When you write `s.length`, JavaScript creates a temporary `String` object around `"hello"`.
2. It reads `length` from that object: `5`.
3. The temporary object is thrown away immediately; `s` is still a primitive string.
4. `toUpperCase()` returns a **new** string; `s` itself never changes, because strings are immutable.

**Do not create wrappers yourself** with `new String()`, `new Number()` or `new Boolean()`: they make objects, not primitives (`typeof new String("hello")` is `"object"`), which causes confusing comparisons.

#### 7. Important Points to Remember {#important-points-to-remember}

1. JavaScript has 8 data types: 7 primitives (`number`, `string`, `boolean`, `undefined`, `null`, `bigint`, `symbol`) and `object`.
2. The type belongs to the value, not to the variable (dynamic typing).
3. Arrays and functions are objects.
4. Primitives are copied and compared by value; objects are copied and compared by reference.
5. `typeof null` is `"object"` because of an old bug; check `null` with `=== null`.
6. Primitives can use methods through temporary wrapper objects, but they stay immutable.

## Interview Questions {#interview-questions}

#### What are the data types in JavaScript? What is the difference between primitive and non-primitive types?

**JavaScript has eight data types:** seven **primitive** types — `number`, `string`, `boolean`, `undefined`, `null`, `bigint` and `symbol` — and one **non-primitive** type, `object` (which includes arrays, functions, dates and maps). Primitives are immutable and copied by value; objects are mutable and copied by reference.

Explained above: [Primitive vs Non-Primitive](#primitive-vs-non-primitive)

#### Why does typeof null return "object"?

**`typeof null` returns `"object"` because of a bug in the first version of JavaScript** that was never fixed, since fixing it would break existing websites; `null` is actually a primitive value, not an object.

Explained above: [Checking the Type with typeof](#checking-the-type-with-typeof)

#### What is the typeof operator? What does it return for an array and a function?

**`typeof`** is an operator that returns a string naming the type of a value: `"number"`, `"string"`, `"boolean"`, `"undefined"`, `"bigint"`, `"symbol"`, `"function"` or `"object"`.

Explained above: [Checking the Type with typeof](#checking-the-type-with-typeof)

#### What are wrapper objects? Why does "abc".length work if a string is a primitive?

**Wrapper objects** are temporary objects (`String`, `Number`, `Boolean`, `BigInt`, `Symbol`) that JavaScript creates automatically when you access a property or method on a primitive; this is called **auto-boxing**, and the wrapper is thrown away right after the access.

Explained above: [Wrapper Objects](#wrapper-objects-how-abc-length-works)

## References {#references}

- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — MDN Web Docs, accessed 2026-11-23
- [JavaScript data types and data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures) — MDN Web Docs, accessed 2026-11-23
- [typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) — MDN Web Docs (including why `typeof null` is `"object"`), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
