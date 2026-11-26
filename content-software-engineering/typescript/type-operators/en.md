---
description: TypeScript notes on Type Operators: The keyof Operator, typeof in Types and Indexed Access Types, Structural Typing.
updated: 2026-11-24
layout: concepts
---

### The keyof Operator {#the-keyof-operator}

**`keyof T`** produces a union of the property names (keys) of the type `T` as literal types — for `{ id: number; name: string }` it is `"id" | "name"`; it is used to accept only valid keys of an object.

```ts tab
interface Product {
  id: number;
  name: string;
  price: number;
}
type ProductKey = keyof Product;                       // "id" | "name" | "price"
function sortBy<T>(items: T[], key: keyof T): T[] {
  return [...items].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));
}
const products: Product[] = [
  { id: 2, name: "Pen", price: 20 },
  { id: 1, name: "Book", price: 350 },
];
const k: ProductKey = "price";
console.log(sortBy(products, k).map((p) => p.name), sortBy(products, "name").map((p) => p.id));
```

```text tab=Output
[ 'Pen', 'Book' ] [ 1, 2 ]
```

```ts tab="Code with errors"
interface Product {
  id: number;
  name: string;
  price: number;
}
function sortBy<T>(items: T[], key: keyof T): T[] {
  return items;
}
sortBy([{ id: 1, name: "Pen", price: 20 }] as Product[], "cost");
```

```text tab="tsc output"
example.ts(9,58): error TS2345: Argument of type '"cost"' is not assignable to parameter of type 'keyof Product'.
```

### typeof in Types and Indexed Access Types {#typeof-in-types-and-indexed-access-types}

**In a type position, `typeof value` gives the TypeScript type of an existing variable or function (it is different from the JavaScript runtime `typeof`, which returns a string); an indexed access type, `T["key"]`, looks up the type of a property — and `T[number]` gives the element type of an array or tuple.**

```ts tab
const config = {
  apiUrl: "https://api.example.com",
  retries: 3,
  features: ["chat", "search"],
};
type Config = typeof config;                               // the type of the value
type Retries = Config["retries"];                          // number (indexed access)
type Feature = Config["features"][number];                 // string (element of the array)

const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number];                        // "admin" | "editor" | "viewer"

interface ApiResponse {
  data: { user: { id: number; tags: string[] } };
}
type UserData = ApiResponse["data"]["user"];               // a nested lookup

const r: Retries = 5;
const f: Feature = "voice";
const role: Role = "editor";
const ud: UserData = { id: 1, tags: ["new"] };
console.log(typeof config, r, f, role, ud.tags);           // runtime typeof: "object"
```

```text tab=Output
object 5 voice editor [ 'new' ]
```

### Structural Typing {#structural-typing}

**TypeScript uses structural typing: two types are compatible if they have compatible shapes (the same required properties with compatible types), no matter what they are called or where they were declared — "if it walks like a duck and quacks like a duck, it is a duck".** Languages such as Java and C# use nominal typing, where the declared name matters.

```ts tab
interface Point {
  x: number;
  y: number;
}
class Coordinate {
  constructor(
    public x: number,
    public y: number,
  ) {}
}
function plot(p: Point): string {
  return `(${p.x}, ${p.y})`;
}

const c = new Coordinate(3, 4);              // never declared as a Point
const extra = {
  x: 1,
  y: 2,
  z: 3,
}; // has more than a Point
console.log(plot(c), plot(extra));           // both are accepted: they have the shape

type UserId = number & { readonly __brand: "UserId" };   // a "branded" type to simulate nominal typing
const toUserId = (n: number) => n as UserId;
function findUser(id: UserId) {
  return `user ${id}`;
}
console.log(findUser(toUserId(7)));
```

```text tab=Output
(3, 4) (1, 2)
user 7
```

1. Extra properties are allowed when a **variable** is passed (`extra` above); they are an error only in an object **literal** written directly in place (excess property checking).
2. **Pitfall:** two different ID types that are both `number` are interchangeable, so passing an `OrderId` where a `UserId` is expected is not caught. **Branded types** (as above) are a common workaround.

## Interview Questions {#interview-questions}

#### What is the keyof operator?

**`keyof T`** produces a union of the property names (keys) of the type `T` as literal types — for `{ id: number; name: string }` it is `"id" | "name"`; it is used to accept only valid keys of an object.

Explained above: [The keyof Operator](#the-keyof-operator)

#### What is typeof in a type context? What is indexed access typing?

**In a type position, `typeof value` gives the TypeScript type of an existing variable or function (it is different from the JavaScript runtime `typeof`, which returns a string); an indexed access type, `T["key"]`, looks up the type of a property — and `T[number]` gives the element type of an array or tuple.**

Explained above: [typeof in Types and Indexed Access Types](#typeof-in-types-and-indexed-access-types)

#### What is structural typing?

**TypeScript uses structural typing: two types are compatible if they have compatible shapes (the same required properties with compatible types), no matter what they are called or where they were declared — "if it walks like a duck and quacks like a duck, it is a duck".** Languages such as Java and C# use nominal typing, where the declared name matters.

Explained above: [Structural Typing](#structural-typing)

## References {#references}

- [Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html), [Typeof Type Operator](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html) and [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) — TypeScript Handbook (structural typing), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
