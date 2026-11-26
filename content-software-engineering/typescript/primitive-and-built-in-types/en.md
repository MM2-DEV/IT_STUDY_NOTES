---
description: TypeScript notes on Primitive and Built-in Types: Basic Data Types, string vs String, symbol and bigint, object vs {} vs Object, Object Type Syntax.
updated: 2026-11-24
layout: concepts
---

### Basic Data Types {#basic-data-types}

**The basic types in TypeScript** are the JavaScript primitives — `string`, `number`, `boolean`, `bigint`, `symbol`, `null` and `undefined` — plus TypeScript's special types `any`, `unknown`, `never`, `void` and `object`, and the composite types arrays, tuples and enums.

| Type | Meaning | Example |
| --- | --- | --- |
| `string` | Text. | `let n: string = "Rahim"` |
| `number` | All numbers, integer or decimal (64-bit floating point). | `let age: number = 28` |
| `boolean` | `true` or `false`. | `let ok: boolean = true` |
| `bigint` | Integers larger than `Number.MAX_SAFE_INTEGER`. | `let big: bigint = 10n` |
| `symbol` | A unique, immutable value. | `let s: symbol = Symbol("id")` |
| `null` | An intentional empty value. | `let x: string \| null = null` |
| `undefined` | A value that has not been assigned. | `let y: number \| undefined` |
| `any` | Any value, with type checking switched off. | `let a: any = 1` |
| `unknown` | Any value, but it must be checked before use. | `let u: unknown = JSON.parse(s)` |
| `never` | A value that never occurs. | `function fail(): never { throw … }` |
| `void` | No useful return value. | `function log(): void {}` |

**Pitfall:** the type is `boolean`, not `bool`, and there is no separate `int` or `float` type — both are `number`.

### string vs String {#string-vs-string}

**`string`** (lowercase) is the primitive type for text, while **`String`** (uppercase) is the type of the JavaScript wrapper **object** created with `new String()`. Always use the lowercase primitive types `string`, `number` and `boolean`.

```ts tab
function reverse(s: string): string {
  return s.split("").reverse().join("");
}
const boxed: String = new String("hi");
console.log(reverse("TypeScript"), typeof boxed, typeof "hi");
```

```text tab=Output
tpircSepyT object string
```

The classic interview snippet `function reverse(s: String): String;` has **two** problems:

```ts tab
const boxed: String = new String("hi");
const p: string = boxed;
function reverse(s: String): String;
```

```text tab="tsc output"
strings-err.ts(2,7): error TS2322: Type 'String' is not assignable to type 'string'.
  'string' is a primitive, but 'String' is a wrapper object. Prefer using 'string' when possible.
strings-err.ts(3,10): error TS2391: Function implementation is missing or not immediately following the declaration.
```

1. It uses the wrapper type `String` instead of `string`; a `String` object cannot be used where a `string` is expected.
2. It is only an overload **signature** with no function body; in a `.ts` file a signature must be followed by an implementation (signatures alone are allowed only in `.d.ts` declaration files).

### symbol and bigint {#symbol-and-bigint}

**`symbol`** is the type of unique, immutable values created with `Symbol()`, often used as unique object keys; **`bigint`** is the type of arbitrarily large integers, written with an `n` suffix, used when a number is larger than `Number.MAX_SAFE_INTEGER` (2⁵³ − 1).

```ts tab
const big: bigint = 9007199254740993n;
const id1: symbol = Symbol("id");
const id2: symbol = Symbol("id");
console.log(big * 2n, id1 === id2, id1.toString());
console.log(Number.MAX_SAFE_INTEGER + 2);
```

```text tab=Output
18014398509481986n false Symbol(id)
9007199254740992
```

1. Two symbols with the same description are still **different** values (`id1 === id2` is `false`).
2. `number` loses precision above 2⁵³ − 1: `9007199254740991 + 2` should be `…993`, but prints `…992`. `bigint` keeps exact values.
3. `bigint` literals need `target` ES2020 or later, and `bigint` and `number` cannot be mixed in arithmetic (`1n + 1` is an error).

### object vs {} vs Object {#object-vs-vs-object}

**`object`** (lowercase) is the type of any **non-primitive** value — objects, arrays and functions — while **`{}`** and **`Object`** accept any value except `null` and `undefined`, including primitives such as strings and numbers.

```ts tab=Code
let a: object = { x: 1 };
let b: {} = "hello";
let c: Object = 42;
let point: { x: number; y: number; label?: string } = { x: 3, y: 4 };
console.log(a, b, c, point);
```

```text tab=Output
{ x: 1 } hello 42 { x: 3, y: 4 }
```

```ts tab="Code with errors"
let a: object = 42;
let b: {} = null;
```

```text tab="tsc output"
objtype-err.ts(1,5): error TS2322: Type 'number' is not assignable to type 'object'.
objtype-err.ts(2,5): error TS2322: Type 'null' is not assignable to type '{}'.
```

| Type | Accepts | Rejects |
| --- | --- | --- |
| `object` | `object` accepts objects, arrays and functions. | `object` rejects primitives, `null` and `undefined`. |
| `{}` | `{}` accepts every value except `null` and `undefined`, including primitives. | `{}` rejects only `null` and `undefined`. |
| `Object` | `Object` accepts the same values as `{}`. | `Object` rejects only `null` and `undefined`. |

In real code none of these is used much: describe the **shape** of the object instead, as shown next.

### Object Type Syntax {#object-type-syntax}

**An object type** is written with an object type literal, `{ property: type; … }`, which lists each property and its type; an optional property has `?`, and a readonly property has `readonly`.

```ts
let point: { x: number; y: number; label?: string } = { x: 3, y: 4 };
```

For a shape used in more than one place, give it a name with a `type` alias or an `interface`:

```ts
type Point = {
  readonly x: number;
  readonly y: number;
  label?: string;
};
interface User {
  id: number;
  name: string;
  email?: string;
}
```

The differences between `type` and `interface` are on [Interfaces and Type Aliases](/software-engineering/typescript/interfaces-and-type-aliases).

## Interview Questions {#interview-questions}

#### What are the basic data types in TypeScript?

**The basic types in TypeScript** are the JavaScript primitives — `string`, `number`, `boolean`, `bigint`, `symbol`, `null` and `undefined` — plus TypeScript's special types `any`, `unknown`, `never`, `void` and `object`, and the composite types arrays, tuples and enums.

Explained above: [Basic Data Types](#basic-data-types)

#### What is the difference between string and String?

**`string`** (lowercase) is the primitive type for text, while **`String`** (uppercase) is the type of the JavaScript wrapper **object** created with `new String()`. Always use the lowercase primitive types `string`, `number` and `boolean`.

Explained above: [string vs String](#string-vs-string)

#### What are the symbol and bigint types?

**`symbol`** is the type of unique, immutable values created with `Symbol()`, often used as unique object keys; **`bigint`** is the type of arbitrarily large integers, written with an `n` suffix, used when a number is larger than `Number.MAX_SAFE_INTEGER` (2⁵³ − 1).

Explained above: [symbol and bigint](#symbol-and-bigint)

#### What is the object type, and how is it different from {} and Object?

**`object`** (lowercase) is the type of any **non-primitive** value — objects, arrays and functions — while **`{}`** and **`Object`** accept any value except `null` and `undefined`, including primitives such as strings and numbers.

Explained above: [object vs {} vs Object](#object-vs-vs-object)

#### What is the syntax for typing an object?

**An object type** is written with an object type literal, `{ property: type; … }`, which lists each property and its type; an optional property has `?`, and a readonly property has `readonly`.

Explained above: [Object Type Syntax](#object-type-syntax)

## References {#references}

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript (official documentation), accessed 2026-11-23
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html) — TypeScript Handbook (`string` vs `String`), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. aershov24 lists the type `bool`; the TypeScript type is `boolean` (TypeScript Handbook).
