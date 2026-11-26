---
description: TypeScript notes on Union and Function Utilities: Exclude, Extract and NonNullable, ReturnType, Parameters and Awaited.
updated: 2026-11-24
layout: concepts
---

### Exclude, Extract and NonNullable {#exclude-extract-and-nonnullable}

**These three filter union types: `Exclude<U, E>` removes from the union `U` every member assignable to `E`, `Extract<U, E>` keeps only those members, and `NonNullable<T>` removes `null` and `undefined`.**

```ts tab
type Status = "idle" | "loading" | "success" | "error";
type Settled = Exclude<Status, "idle" | "loading">;        // "success" | "error"
type Busy = Extract<Status, "loading" | "uploading">;       // "loading"
type MaybeName = string | null | undefined;
type Name = NonNullable<MaybeName>;                          // string

const s: Settled = "error";
const b: Busy = "loading";
const n: Name = "Rahim";
type Mixed = string | number | (() => void);
type OnlyFunctions = Extract<Mixed, Function>;               // () => void
const fn: OnlyFunctions = () => {
  console.log("called");
};
fn();
console.log(s, b, n);
```

```text tab=Output
called
error loading Rahim
```

`Exclude` and `Omit` are often confused: **`Exclude` works on the members of a union, `Omit` works on the properties of an object type.** `Omit<T, K>` is in fact built with `Exclude<keyof T, K>`.

### ReturnType, Parameters and Awaited {#returntype-parameters-and-awaited}

**`ReturnType<F>`** gives the return type of a function type, **`Parameters<F>`** gives its parameter types as a tuple, and **`Awaited<T>`** gives the type that a promise resolves to (unwrapping nested promises); they let you reuse the types of existing functions instead of declaring them twice.

```ts tab
function createUser(name: string, age: number) {
  return {
    id: Math.floor(Math.random() * 1000),
    name,
    age,
    createdAt: new Date(),
  };
}
async function fetchOrders(userId: number) {
  return [{ id: 1, userId, total: 500 }];
}
type User = ReturnType<typeof createUser>;               // { id: number; name: string; age: number; createdAt: Date }
type CreateUserArgs = Parameters<typeof createUser>;     // [name: string, age: number]
type Orders = Awaited<ReturnType<typeof fetchOrders>>;   // { id: number; userId: number; total: number }[]

const args: CreateUserArgs = ["Nadia", 28];
const user: User = createUser(...args);
const orders: Orders = [{ id: 2, userId: user.id, total: 900 }];
type Nested = Awaited<Promise<Promise<string>>>;          // string
const text: Nested = "unwrapped";
console.log(user.name, user.age, orders[0].total, text);
```

```text tab=Output
Nadia 28 900 unwrapped
```

**Typical uses:** typing the result of a function you do not control (a library factory), typing a Redux store (`type RootState = ReturnType<typeof store.getState>`), wrapping a function with the same arguments (`(...args: Parameters<typeof fn>) => …`), and typing the resolved value of an async function. Note `typeof createUser` — `ReturnType` needs a **type**, not the function value.

## Interview Questions {#interview-questions}

#### What are Exclude, Extract and NonNullable?

**These three filter union types: `Exclude<U, E>` removes from the union `U` every member assignable to `E`, `Extract<U, E>` keeps only those members, and `NonNullable<T>` removes `null` and `undefined`.**

Explained above: [Exclude, Extract and NonNullable](#exclude-extract-and-nonnullable)

#### What are ReturnType, Parameters and Awaited?

**`ReturnType<F>`** gives the return type of a function type, **`Parameters<F>`** gives its parameter types as a tuple, and **`Awaited<T>`** gives the type that a promise resolves to (unwrapping nested promises); they let you reuse the types of existing functions instead of declaring them twice.

Explained above: [ReturnType, Parameters and Awaited](#returntype-parameters-and-awaited)

## References {#references}

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Typeof Type Operator](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
