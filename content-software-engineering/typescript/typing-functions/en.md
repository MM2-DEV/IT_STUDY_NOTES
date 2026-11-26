---
description: TypeScript notes on Typing Functions: Generic First-Element Function, Function Accepting a Union Parameter, Overloaded Function, Generic Property Getter with keyof.
updated: 2026-11-24
layout: concepts
---

### Generic First-Element Function {#generic-first-element-function}

**Declare a type parameter `T`, accept `T[]` (or `readonly T[]`) and return `T | undefined` — an empty array has no first element, so `undefined` must be part of the return type.**

```ts tab
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
const n = first([5, 10, 15]);          // number | undefined
const s = first(["a", "b"]);           // string | undefined
const none = first<number>([]);        // undefined
console.log(n, s, none, (n ?? 0) + 1);
```

```text tab=Output
5 a undefined 6
```

Returning plain `T` would be a lie for empty arrays; with `noUncheckedIndexedAccess`, TypeScript would even report it.

### Function Accepting a Union Parameter {#function-accepting-a-union-parameter}

**Type the parameter as the union `string | number` and narrow it with `typeof` before using type-specific methods; if the return type depends on the argument type, use overloads or a generic instead.**

```ts tab
function formatId(id: string | number): string {
  if (typeof id === "number") return `#${id.toString().padStart(5, "0")}`;
  return id.trim().toUpperCase();
}
console.log(formatId(42), formatId("  ab-7 "));

function double<T extends string | number>(value: T): T extends string ? string : number;
function double(value: string | number): string | number {
  return typeof value === "string" ? value.repeat(2) : value * 2;
}
const a = double(21);          // number
const b = double("ha");        // string
console.log(a + 1, b.toUpperCase());
```

```text tab=Output
#00042 AB-7
43 HAHA
```

### Overloaded Function {#overloaded-function}

**Write two or more overload signatures (without bodies), then one implementation signature that is compatible with all of them and checks the arguments at runtime; callers can only use the overload signatures.**

```ts tab
function parse(value: string): number;
function parse(value: string[]): number[];
function parse(value: string | string[]): number | number[] {
  return Array.isArray(value) ? value.map(Number) : Number(value);
}
const one = parse("42");               // number
const many = parse(["1", "2", "3"]);   // number[]
console.log(one + 1, many.reduce((a, b) => a + b, 0));
```

```text tab=Output
43 6
```

More detail is on [Callbacks and Overloads](/software-engineering/typescript/callbacks-and-overloads).

### Generic Property Getter with keyof {#generic-property-getter-with-keyof}

**Use two type parameters, `T` for the object and `K extends keyof T` for the key, and return `T[K]`; the key is then limited to the object's real keys, and the return type is the exact type of that property.**

```ts tab
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const product = {
  id: 7,
  name: "Pen",
  price: 20,
  tags: ["office"],
};
const price = getProperty(product, "price");    // number
const tags = getProperty(product, "tags");      // string[]
console.log(price * 2, tags.join(","));
```

```text tab=Output
40 office
```

```ts tab="Code with errors"
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProperty({ id: 7, name: "Pen" }, "price");
```

```text tab="tsc output"
example.ts(4,37): error TS2345: Argument of type '"price"' is not assignable to parameter of type '"id" | "name"'.
```

## Interview Questions {#interview-questions}

#### Write a generic function that returns the first element of an array.

**Declare a type parameter `T`, accept `T[]` (or `readonly T[]`) and return `T | undefined` — an empty array has no first element, so `undefined` must be part of the return type.**

Explained above: [Generic First-Element Function](#generic-first-element-function)

#### Write a function that accepts both a string and a number.

**Type the parameter as the union `string | number` and narrow it with `typeof` before using type-specific methods; if the return type depends on the argument type, use overloads or a generic instead.**

Explained above: [Function Accepting a Union Parameter](#function-accepting-a-union-parameter)

#### Write a function using function overloading.

**Write two or more overload signatures (without bodies), then one implementation signature that is compatible with all of them and checks the arguments at runtime; callers can only use the overload signatures.**

Explained above: [Overloaded Function](#overloaded-function)

#### Create a generic function that accepts an object and one of its valid keys.

**Use two type parameters, `T` for the object and `K extends keyof T` for the key, and return `T[K]`; the key is then limited to the object's real keys, and the return type is the exact type of that property.**

Explained above: [Generic Property Getter with keyof](#generic-property-getter-with-keyof)

## References {#references}

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) and [More on Functions: overloads](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads) — TypeScript Handbook, accessed 2026-11-23
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (type predicates, discriminated unions, exhaustiveness), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
