---
description: TypeScript notes on any, unknown, never and void: The any Type, any vs unknown, The never Type, void vs never.
updated: 2026-11-24
layout: concepts
---

### The any Type {#the-any-type}

**`any`** is a type that switches type checking off for a value: any value can be assigned to it, and any operation on it is allowed, so errors are found only at runtime.

```ts tab
let a: any = 42;
a.toUpperCase();
```

```text tab=Output
TypeError: a.toUpperCase is not a function
```

The compiler reported nothing, but the program crashed at runtime. `any` also spreads: a value read from an `any` is also `any`.

**When `any` is acceptable:**

1. While migrating a JavaScript file to TypeScript, as a temporary step.
2. For a third-party value that has no type definitions, until you write one.

In all other cases prefer **`unknown`**, a specific type, or a generic. Turn on `noImplicitAny` (part of `strict`) so that `any` is never introduced by accident.

### any vs unknown {#any-vs-unknown}

**Both `any` and `unknown` accept every value,** but `any` lets you do anything with the value without checks, while `unknown` forces you to check (narrow) its type before you use it. `unknown` is the type-safe counterpart of `any`.

```ts tab=Code
let a: any = "hello";
console.log(a.toUpperCase());   // allowed, no checking
let u: unknown = "hello";
if (typeof u === "string") {
  console.log(u.toUpperCase()); // allowed after narrowing
}
```

```text tab=Output
HELLO
HELLO
```

```ts tab="Code with errors"
let u: unknown = "hello";
u.toUpperCase();
let n: number = u;
```

```text tab="tsc output"
anyunk.ts(2,1): error TS18046: 'u' is of type 'unknown'.
anyunk.ts(3,5): error TS2322: Type 'unknown' is not assignable to type 'number'.
```

| Basis | `any` | `unknown` |
| --- | --- | --- |
| Using the value | With `any`, every operation is allowed without checks. | With `unknown`, no operation is allowed until the type is narrowed. |
| Assigning it elsewhere | An `any` value can be assigned to any other type. | An `unknown` value can be assigned only to `unknown` or `any`. |
| Safety | `any` is unsafe, because it turns off type checking. | `unknown` is safe, because it forces a check. |

**Follow-up:** "What is the type of `e` in `catch (e)`?" — `unknown` when `strict` is on (`useUnknownInCatchVariables`), so you write `if (e instanceof Error) console.log(e.message)`.

### The never Type {#the-never-type}

**`never`** is the type of a value that can never occur: it is the return type of a function that never returns normally (it always throws or loops forever), and the type of a variable after every possible case has been eliminated.

**Uses:**

1. A function that always throws or never ends.
2. **Exhaustiveness checking:** in the `default` branch of a `switch` over a union, the value has type `never`; if someone adds a new case to the union and forgets to handle it, the assignment to `never` becomes a compile error.
3. Filtering in conditional types (for example, `Exclude<T, U>` returns `never` for removed members).

```ts tab
function fail(message: string): never {
  throw new Error(message);
}
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.r ** 2;
    case "square":
      return s.side ** 2;
    default: {
      const unreachable: never = s; // compile error if a new kind is not handled
      return unreachable;
    }
  }
}
console.log(area({ kind: "square", side: 4 }).toFixed(2));
try {
  fail("Invalid input");
} catch (e) {
  console.log((e as Error).message);
}
```

```text tab=Output
16.00
Invalid input
```

`never` is the **bottom type**: it is assignable to every type, but no value (except another `never`) is assignable to it.

### void vs never {#void-vs-never}

**`void`** is the return type of a function that finishes normally but returns no useful value (it actually returns `undefined`), while **`never`** is the return type of a function that never finishes normally, because it always throws or runs forever.

```ts tab
function log(msg: string): void {
  console.log(msg);
}
const result = log("saved");
console.log(result);
function forever(): never {
  while (true) {}
}
```

```text tab=Output
saved
undefined
```

| Basis | `void` | `never` |
| --- | --- | --- |
| Meaning | `void` means the function returns, but with no useful value. | `never` means the function never returns at all. |
| Value at runtime | A `void` function actually returns `undefined`. | A `never` function produces no value, because control never comes back. |

## Interview Questions {#interview-questions}

#### What is the any type, and when is it used?

**`any`** is a type that switches type checking off for a value: any value can be assigned to it, and any operation on it is allowed, so errors are found only at runtime.

Explained above: [The any Type](#the-any-type)

#### What is the difference between any and unknown?

**Both `any` and `unknown` accept every value,** but `any` lets you do anything with the value without checks, while `unknown` forces you to check (narrow) its type before you use it. `unknown` is the type-safe counterpart of `any`.

Explained above: [any vs unknown](#any-vs-unknown)

#### What is the never type, and what is it used for?

**`never`** is the type of a value that can never occur: it is the return type of a function that never returns normally (it always throws or loops forever), and the type of a variable after every possible case has been eliminated.

Explained above: [The never Type](#the-never-type)

#### What is the void type? What is the difference between void and never?

**`void`** is the return type of a function that finishes normally but returns no useful value (it actually returns `undefined`), while **`never`** is the return type of a function that never finishes normally, because it always throws or runs forever.

Explained above: [void vs never](#void-vs-never)

## References {#references}

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript (official documentation), accessed 2026-11-23
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (the `never` type and exhaustiveness checking), accessed 2026-11-23
- [strict](https://www.typescriptlang.org/tsconfig/#strict) — TSConfig Reference, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
