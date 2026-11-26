---
description: TypeScript notes on Constraints, Defaults and Reuse: Generic Constraints (extends), Multiple and Default Type Parameters, Reusable Generic API Response Type.
updated: 2026-11-24
layout: concepts
---

### Generic Constraints (extends) {#generic-constraints-extends}

**A generic constraint limits which types a type parameter can be, written with `extends`: `<T extends { id: number }>` means "T can be any type, as long as it has a numeric `id`"; inside the function you can then safely use the members that the constraint guarantees.**

```ts tab
function getId<T extends { id: number }>(value: T): number {
  return value.id;                                    // safe: T is guaranteed to have id
}
console.log(getId({ id: 1, name: "John" }));          // extra properties are fine

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;                // works for strings and arrays
}
console.log(longest("apple", "fig"), longest([1, 2], [1, 2, 3]));

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {   // K must be a key of T
  return obj[key];
}
const user = { name: "Rahim", age: 30 };
const age = getProp(user, "age");                     // typed as number
console.log(age + 1);
```

```text tab=Output
1
apple [ 1, 2, 3 ]
31
```

```ts tab="Code with errors"
function getId<T extends { id: number }>(value: T) {
  return value.id;
}
getId({ name: "John" });                              // missing id
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProp({ name: "Rahim" }, "email");                  // not a key
function noConstraint<T>(value: T) {
  return value.length; // T might not have length
}
```

```text tab="tsc output"
example.ts(4,9): error TS2353: Object literal may only specify known properties, and 'name' does not exist in type '{ id: number; }'.
example.ts(8,28): error TS2345: Argument of type '"email"' is not assignable to parameter of type '"name"'.
example.ts(10,16): error TS2339: Property 'length' does not exist on type 'T'.
```

1. **`extends` in a constraint means "is assignable to" (has at least these members)**, not class inheritance.
2. **`K extends keyof T`** is the classic pattern for "an object and one of its valid keys"; the return type `T[K]` is the exact type of that property.

### Multiple and Default Type Parameters {#multiple-and-default-type-parameters}

**Yes: a generic can declare several type parameters separated by commas (`<K, V>`), and each type parameter can have a default (`<T = string>`) that is used when the type is neither given nor inferred, just like a default function argument.**

```ts tab
function pair<K, V>(key: K, value: V): [K, V] {          // two type parameters
  return [key, value];
}
const p = pair("age", 30);                                // [string, number]
console.log(p);

function mapValues<T, R>(obj: Record<string, T>, fn: (v: T) => R): Record<string, R> {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v)]));
}
console.log(mapValues({ a: 1, b: 2 }, (n) => `${n * 10}%`));

interface ApiError<TCode = string> {                      // a default type parameter
  code: TCode;
  message: string;
}
const e1: ApiError = { code: "NOT_FOUND", message: "No user" };        // TCode = string
const e2: ApiError<number> = { code: 404, message: "No user" };        // TCode = number
console.log(typeof e1.code, typeof e2.code);
```

```text tab=Output
[ 'age', 30 ]
{ a: '10%', b: '20%' }
string number
```

Common examples of multiple and default type parameters: `Map<K, V>`, `Record<K, V>`, `Promise<T>`, and React's `useState<S>` and `useReducer`.

### Reusable Generic API Response Type {#reusable-generic-api-response-type}

**Define one generic type for the envelope your API always returns, with a type parameter for the data part — for example `ApiResponse<T>` as a discriminated union of success (`data: T`) and error (`error`) — and a generic fetch helper that returns `Promise<ApiResponse<T>>`; every endpoint then reuses it with its own data type.**

```ts tab
type ApiResponse<T> =
  | { success: true; data: T; meta?: { page: number; total: number } }
  | { success: false; error: { code: string; message: string } };

interface User {
  id: number;
  name: string;
}
interface Product {
  sku: string;
  price: number;
}

async function apiGet<T>(url: string): Promise<ApiResponse<T>> {
  // a fake server, so that the example runs anywhere
  const fake: Record<string, unknown> = {
    "/users": {
      success: true,
      data: [{ id: 1, name: "Rahim" }],
      meta: { page: 1, total: 1 },
    },
    "/products/x": { success: false, error: { code: "NOT_FOUND", message: "Product not found" } },
  };
  return fake[url] as ApiResponse<T>;         // a real version would validate the JSON here
}
async function main() {
  const users = await apiGet<User[]>("/users");
  if (users.success) console.log(users.data[0].name, users.meta?.total);   // data: User[]
  const product = await apiGet<Product>("/products/x");
  if (!product.success) console.log(product.error.code, "-", product.error.message);
}
main();
```

```text tab=Output
Rahim 1
NOT_FOUND - Product not found
```

**Why this design:** the `success` discriminant forces callers to handle the error case before they can touch `data`; adding a new endpoint needs only a new data type; and the same pattern is used for paginated responses (`ApiResponse<Page<Product>>`). Remember that the `as ApiResponse<T>` cast is a promise to the compiler, not a check — validate real responses at runtime.

## Interview Questions {#interview-questions}

#### What are generic constraints? What does extends mean in generics?

**A generic constraint limits which types a type parameter can be, written with `extends`: `<T extends { id: number }>` means "T can be any type, as long as it has a numeric `id`"; inside the function you can then safely use the members that the constraint guarantees.**

Explained above: [Generic Constraints (extends)](#generic-constraints-extends)

#### Can a generic have several type parameters? What are default type parameters?

**Yes: a generic can declare several type parameters separated by commas (`<K, V>`), and each type parameter can have a default (`<T = string>`) that is used when the type is neither given nor inferred, just like a default function argument.**

Explained above: [Multiple and Default Type Parameters](#multiple-and-default-type-parameters)

#### How do you create a reusable generic API response type?

**Define one generic type for the envelope your API always returns, with a type parameter for the data part — for example `ApiResponse<T>` as a discriminated union of success (`data: T`) and error (`error`) — and a generic fetch helper that returns `Promise<ApiResponse<T>>`; every endpoint then reuses it with its own data type.**

Explained above: [Reusable Generic API Response Type](#reusable-generic-api-response-type)

## References {#references}

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) — TypeScript Handbook (function types, optional parameters, overloads, rest parameters, void, generic functions and constraints), accessed 2026-11-23
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — TypeScript Handbook (generic types, classes, constraints, keyof constraints), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
