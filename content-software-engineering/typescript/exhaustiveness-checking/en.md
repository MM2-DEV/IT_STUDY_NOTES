---
description: TypeScript notes on Exhaustiveness Checking: Exhaustive Checking with never.
updated: 2026-11-24
layout: concepts
---

### Exhaustive Checking with never {#exhaustive-checking-with-never}

**Exhaustive checking** makes the compiler verify that every member of a union has been handled; after all cases of a `switch` (or `if` chain) the remaining type is `never`, so assigning the value to a variable of type `never` compiles only when nothing is left — and becomes a compile error as soon as a new, unhandled member is added to the union.

```ts tab
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    default:
      return assertNever(shape); // shape is never here
  }
}
console.log(area({ kind: "circle", radius: 1 }).toFixed(2), area({ kind: "square", side: 3 }));
```

```text tab=Output
3.14 9
```

Adding a new member without handling it:

```ts tab="Code with errors"
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "triangle"; base: number; height: number };   // new member
function assertNever(value: never): never {
  throw new Error(String(value));
}
function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    default:
      return assertNever(shape);
  }
}
```

```text tab="tsc output"
example.ts(15,26): error TS2345: Argument of type '{ kind: "triangle"; base: number; height: number; }' is not assignable to parameter of type 'never'.
```

**Why it matters:** in a large codebase, adding a new status, action or shape automatically shows every place that must be updated. The runtime `throw` in `assertNever` is a safety net for data that does not match the types (for example, a new value sent by the server).

## Interview Questions {#interview-questions}

#### What is exhaustive type checking? What is the purpose of never in it?

**Exhaustive checking** makes the compiler verify that every member of a union has been handled; after all cases of a `switch` (or `if` chain) the remaining type is `never`, so assigning the value to a variable of type `never` compiles only when nothing is left — and becomes a compile error as soon as a new, unhandled member is added to the union.

Explained above: [Exhaustive Checking with never](#exhaustive-checking-with-never)

## References {#references}

- [Narrowing: using type predicates and the never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
