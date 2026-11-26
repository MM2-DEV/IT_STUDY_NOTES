---
description: TypeScript notes on Type Assertions: Type Assertions vs Type Casting, Non-Null Assertion Operator (!).
updated: 2026-11-24
layout: concepts
---

### Type Assertions vs Type Casting {#type-assertions-vs-type-casting}

**A type assertion (`value as Type`) tells the compiler to treat a value as a specific type when you know more than it does; it is purely compile-time — it does not convert the value or check it at runtime — whereas type casting or conversion in other languages (and `Number()`, `String()` in JavaScript) actually changes the value.**

```ts tab
const input = "42" as unknown;
const asserted = input as number;              // compile-time only: nothing is converted
console.log(typeof asserted, asserted);         // still a string at runtime!
const converted = Number(input);                // real conversion
console.log(typeof converted, converted + 1);
const el = { tagName: "INPUT", value: "hello" } as { tagName: string; value: string };
console.log(el.value);
```

```text tab=Output
string 42
number 43
hello
```

```ts tab="Code with errors"
const n = "hello" as number;           // not allowed: the types do not overlap
const forced = "hello" as unknown as number;   // a "double assertion" forces it (dangerous)
```

```text tab="tsc output"
example.ts(1,11): error TS2352: Conversion of type 'string' to type 'number' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.
```

1. **Two syntaxes:** `value as Type` and `<Type>value`. The angle-bracket form **cannot be used in `.tsx` files**, because `<Type>` looks like JSX, so `as` is the standard.
2. TypeScript refuses assertions between unrelated types; `as unknown as T` forces them and should almost never be used.
3. **When assertions are acceptable:** DOM queries (`document.getElementById("x") as HTMLInputElement`), test fixtures, and code just after a runtime check. For external data (API responses, `JSON.parse`), prefer validation with a type guard or a schema.

### Non-Null Assertion Operator (!) {#non-null-assertion-operator}

**The non-null assertion operator `!`, written after an expression (`value!`), tells the compiler that the value is definitely not `null` or `undefined`, removing those types without any runtime check; if you are wrong, the program crashes at runtime.**

```ts tab
const users = new Map<number, { name: string }>([[1, { name: "Rahim" }]]);
const known = users.get(1)!;                 // we are sure id 1 exists
console.log(known.name);
const maybe = users.get(2);
console.log(maybe?.name ?? "not found");     // safer than users.get(2)!.name
try {
  console.log(users.get(2)!.name);           // compiles, but crashes
} catch (e) {
  console.log((e as Error).constructor.name + ": " + (e as Error).message);
}
```

```text tab=Output
Rahim
not found
TypeError: Cannot read properties of undefined (reading 'name')
```

Prefer real checks — `if (value)`, optional chaining `?.`, nullish coalescing `??`, or throwing a clear error — and keep `!` for cases the compiler cannot see but you can guarantee, such as a value set in a lifecycle method before use.

## Interview Questions {#interview-questions}

#### What is a type assertion? How is it different from type casting?

**A type assertion (`value as Type`) tells the compiler to treat a value as a specific type when you know more than it does; it is purely compile-time — it does not convert the value or check it at runtime — whereas type casting or conversion in other languages (and `Number()`, `String()` in JavaScript) actually changes the value.**

Explained above: [Type Assertions vs Type Casting](#type-assertions-vs-type-casting)

#### What is the non-null assertion operator (!)?

**The non-null assertion operator `!`, written after an expression (`value!`), tells the compiler that the value is definitely not `null` or `undefined`, removing those types without any runtime check; if you are wrong, the program crashes at runtime.**

Explained above: [Non-Null Assertion Operator (!)](#non-null-assertion-operator)

## References {#references}

- [Everyday Types: Type Assertions and Non-null Assertion Operator](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
