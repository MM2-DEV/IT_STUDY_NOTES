---
description: TypeScript notes on Object-Shaping Utilities: Utility Types, Partial, Required and Readonly, Pick vs Omit, Record.
updated: 2026-11-24
layout: concepts
---

### Utility Types {#utility-types}

**Utility types** are generic types built into TypeScript that transform an existing type into a new one — making properties optional or read-only, picking or removing properties, building dictionaries, or extracting function and promise types — so you can derive related types from one source instead of writing them again.

| Utility | What it produces |
| --- | --- |
| `Partial<T>` | `Partial` makes every property of `T` optional. |
| `Required<T>` | `Required` makes every property of `T` required. |
| `Readonly<T>` | `Readonly` makes every property of `T` read-only. |
| `Pick<T, K>` | `Pick` keeps only the properties `K` of `T`. |
| `Omit<T, K>` | `Omit` removes the properties `K` from `T`. |
| `Record<K, V>` | `Record` builds an object type with keys `K` and values `V`. |

The union and function utilities — `Exclude`, `Extract`, `NonNullable`, `ReturnType`, `Parameters` and `Awaited` — are explained on [Union and Function Utilities](/software-engineering/typescript/union-and-function-utilities).

**Why they matter:** a single `User` type can produce `Partial<User>` for an update form, `Omit<User, "password">` for API output and `Pick<User, "id" | "name">` for a list — and when `User` changes, all of them update automatically.

### Partial, Required and Readonly {#partial-required-and-readonly}

**`Partial<T>`** makes every property of `T` optional, **`Required<T>`** makes every property required (removing `?`), and **`Readonly<T>`** makes every property read-only; each produces a new type and leaves `T` unchanged.

```ts tab
interface User {
  id: number;
  name: string;
  email?: string;
}
function updateUser(user: User, changes: Partial<User>): User {   // any subset of fields
  return { ...user, ...changes };
}
const u: User = { id: 1, name: "Rahim" };
console.log(updateUser(u, { email: "rahim@example.com" }));

const complete: Required<User> = {
  id: 2,
  name: "Nadia",
  email: "nadia@example.com",
}; // email now required
const frozen: Readonly<User> = { id: 3, name: "Karim" };
console.log(complete.email, frozen.name);
```

```text tab=Output
{ id: 1, name: 'Rahim', email: 'rahim@example.com' }
nadia@example.com Karim
```

```ts tab="Code with errors"
interface User {
  id: number;
  name: string;
  email?: string;
}
const complete: Required<User> = { id: 2, name: "Nadia" };
const frozen: Readonly<User> = { id: 3, name: "Karim" };
frozen.name = "Changed";
```

```text tab="tsc output"
example.ts(6,7): error TS2741: Property 'email' is missing in type '{ id: number; name: string; }' but required in type 'Required<User>'.
example.ts(8,8): error TS2540: Cannot assign to 'name' because it is a read-only property.
```

**Uses:** `Partial` for update/PATCH payloads and form state; `Required` for configuration after defaults are filled in; `Readonly` for props, Redux state and constants. All three are **shallow**: nested objects are not changed.

### Pick vs Omit {#pick-vs-omit}

**`Pick<T, K>`** creates a type with **only** the listed properties of `T`, and **`Omit<T, K>`** creates a type with all the properties of `T` **except** the listed ones; use `Pick` when you need a few fields and `Omit` when you need almost all of them.

```ts tab
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
}
type UserPreview = Pick<User, "id" | "name">;           // only these
type PublicUser = Omit<User, "password">;               // everything except this
type NewUser = Omit<User, "id">;                         // the server assigns the id

const preview: UserPreview = { id: 1, name: "Rahim" };
const pub: PublicUser = {
  id: 1,
  name: "Rahim",
  email: "r@example.com",
  role: "user",
};
const draft: NewUser = {
  name: "Nadia",
  email: "n@example.com",
  password: "secret",
  role: "admin",
};
console.log(Object.keys(preview), Object.keys(pub).length, draft.role);
```

```text tab=Output
[ 'id', 'name' ] 4 admin
```

| Basis | `Pick<T, K>` | `Omit<T, K>` |
| --- | --- | --- |
| Keeps | `Pick` keeps only the listed properties. | `Omit` keeps every property except the listed ones. |
| Key check | `Pick` requires the keys to exist in `T`, so a typo is an error. | `Omit` accepts any key, so a typo in the key is not reported. |

### Record {#record}

**`Record<K, V>`** builds an object type whose keys are of type `K` and whose values are of type `V`; with a union of literal keys it forces an entry for **every** key, which makes it ideal for lookup tables and dictionaries.

```ts tab
type Role = "admin" | "editor" | "viewer";
const permissions: Record<Role, string[]> = {        // every role must be present
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"],
};
const priceById: Record<string, number> = {};         // an open dictionary
priceById["p-1"] = 120;
priceById["p-2"] = 80;
console.log(permissions.editor, Object.values(priceById).reduce((a, b) => a + b, 0));
```

```text tab=Output
[ 'read', 'write' ] 200
```

```ts tab="Code with errors"
type Role = "admin" | "editor" | "viewer";
const permissions: Record<Role, string[]> = {
  admin: ["read"],
  editor: ["read"],
};
```

```text tab="tsc output"
example.ts(2,7): error TS2741: Property 'viewer' is missing in type '{ admin: string[]; editor: string[]; }' but required in type 'Record<Role, string[]>'.
```

**Pitfall:** with `Record<string, number>`, reading a missing key is typed as `number` but is `undefined` at runtime; enable `noUncheckedIndexedAccess`, or use a `Map`, when keys may be missing.

## Interview Questions {#interview-questions}

#### What are utility types?

**Utility types** are generic types built into TypeScript that transform an existing type into a new one — making properties optional or read-only, picking or removing properties, building dictionaries, or extracting function and promise types — so you can derive related types from one source instead of writing them again.

Explained above: [Utility Types](#utility-types)

#### What are Partial, Required and Readonly?

**`Partial<T>`** makes every property of `T` optional, **`Required<T>`** makes every property required (removing `?`), and **`Readonly<T>`** makes every property read-only; each produces a new type and leaves `T` unchanged.

Explained above: [Partial, Required and Readonly](#partial-required-and-readonly)

#### What are Pick and Omit? What is the difference?

**`Pick<T, K>`** creates a type with **only** the listed properties of `T`, and **`Omit<T, K>`** creates a type with all the properties of `T` **except** the listed ones; use `Pick` when you need a few fields and `Omit` when you need almost all of them.

Explained above: [Pick vs Omit](#pick-vs-omit)

#### What is Record?

**`Record<K, V>`** builds an object type whose keys are of type `K` and whose values are of type `V`; with a union of literal keys it forces an entry for **every** key, which makes it ideal for lookup tables and dictionaries.

Explained above: [Record](#record)

## References {#references}

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
