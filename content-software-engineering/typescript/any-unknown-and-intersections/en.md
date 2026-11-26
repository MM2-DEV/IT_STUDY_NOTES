---
description: TypeScript notes on any, unknown and Intersections: Output: any Reassignment, Output: Property Access on unknown, Output: Intersection of Two Unions.
updated: 2026-11-24
layout: concepts
---

### Output: any Reassignment {#output-any-reassignment}

**It compiles and prints `100`: a variable of type `any` can be reassigned to a value of any other type, because `any` switches type checking off.**

```ts tab
let value: any = "Hello";
value = 100;
console.log(value);
```

```text tab=Output
100
```

With `let value = "Hello"` (no annotation), the inferred type would be `string`, and `value = 100` would be a compile error.

### Output: Property Access on unknown {#output-property-access-on-unknown}

**It does not compile: a value of type `unknown` cannot be used — not even to read a property — until it has been narrowed to a specific type, so `value.length` is error TS18046.**

```ts tab="Code with errors"
let value: unknown = "Hello";
console.log(value.length);
```

```text tab="tsc output"
example.ts(2,13): error TS18046: 'value' is of type 'unknown'.
```

The fix is to narrow first:

```ts tab
let value: unknown = "Hello";
if (typeof value === "string") console.log(value.length);
```

```text tab=Output
5
```

### Output: Intersection of Two Unions {#output-intersection-of-two-unions}

**`C` is `number`: the intersection of two unions keeps only the members that are in both, and `number` is the only type that belongs to both `string | number` and `number | boolean`.**

```ts tab="Code with errors"
type A = string | number;
type B = number | boolean;
type C = A & B;
const ok: C = 42;
const notString: C = "hello";
const notBoolean: C = true;
```

```text tab="tsc output"
example.ts(5,7): error TS2322: Type 'string' is not assignable to type 'number'.
example.ts(6,7): error TS2322: Type 'boolean' is not assignable to type 'number'.
```

Mathematically, `(string | number) & (number | boolean)` expands to `(string & number) | (string & boolean) | (number & number) | (number & boolean)`, and every part except `number & number` is `never`.

## Interview Questions {#interview-questions}

#### Q1. What is the output or error? let value: any = "Hello"; value = 100;

**It compiles and prints `100`: a variable of type `any` can be reassigned to a value of any other type, because `any` switches type checking off.**

Explained above: [Output: any Reassignment](#output-any-reassignment)

#### Q2. What happens? let value: unknown = "Hello"; console.log(value.length);

**It does not compile: a value of type `unknown` cannot be used — not even to read a property — until it has been narrowed to a specific type, so `value.length` is error TS18046.**

Explained above: [Output: Property Access on unknown](#output-property-access-on-unknown)

#### Q3. What is the type C? type A = string | number; type B = number | boolean; type C = A & B;

**`C` is `number`: the intersection of two unions keeps only the members that are in both, and `number` is the only type that belongs to both `string | number` and `number | boolean`.**

Explained above: [Output: Intersection of Two Unions](#output-intersection-of-two-unions)

## References {#references}

- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (type predicates, discriminated unions, exhaustiveness), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
