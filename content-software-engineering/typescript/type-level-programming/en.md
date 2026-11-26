---
description: TypeScript notes on Type-Level Programming: Mapped Types, Conditional Types and infer, Template Literal Types.
updated: 2026-11-24
layout: concepts
---

### Mapped Types {#mapped-types}

**A mapped type** creates a new object type by looping over the keys of another type with `[K in keyof T]` and transforming each property's type or modifiers; the built-in `Partial`, `Readonly` and `Record` are mapped types.

```ts tab
interface User {
  id: number;
  name: string;
  active: boolean;
}
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };           // how Readonly works
type MyPartial<T> = { [K in keyof T]?: T[K] };                    // how Partial works
type Mutable<T> = { -readonly [K in keyof T]: T[K] };             // remove readonly with -
type Nullable<T> = { [K in keyof T]: T[K] | null };
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };   // rename keys

const r: MyReadonly<User> = {
  id: 1,
  name: "Rahim",
  active: true,
};
const p: MyPartial<User> = { name: "Only name" };
const n: Nullable<User> = {
  id: 1,
  name: null,
  active: true,
};
const g: Getters<User> = {
  getId: () => 1,
  getName: () => "Rahim",
  getActive: () => true,
};
console.log(r.name, p.name, n.name, g.getName());
```

```text tab=Output
Rahim Only name null Rahim
```

The `as` clause (key remapping, TypeScript 4.1+) renames keys — here `name` becomes `getName`. Modifiers `+`/`-` add or remove `readonly` and `?`.

### Conditional Types and infer {#conditional-types-and-infer}

**A conditional type** chooses a type based on a condition, written like a ternary: `T extends U ? X : Y` means "if `T` is assignable to `U`, the type is `X`, otherwise `Y`"; inside the condition, **`infer`** declares a type variable that TypeScript fills in by matching the pattern, so you can extract a part of a type, such as a function's return type or an array's element type.

```ts tab
type IsString<T> = T extends string ? "yes" : "no";
const a: IsString<"hello"> = "yes";
const b: IsString<42> = "no";

type ElementOf<T> = T extends (infer E)[] ? E : never;            // extract the array element type
type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;   // how ReturnType works
type Unpromise<T> = T extends Promise<infer V> ? V : T;

const e: ElementOf<string[]> = "item";
const ret: MyReturnType<() => { ok: boolean }> = { ok: true };
const v: Unpromise<Promise<number>> = 42;

type ToArray<T> = T extends unknown ? T[] : never;                // distributes over a union
const arr: ToArray<string | number> = ["only strings"];           // string[] | number[]
console.log(a, b, e, ret, v, arr);
```

```text tab=Output
yes no item { ok: true } 42 [ 'only strings' ]
```

**Distributive behaviour:** when the checked type is a bare type parameter and receives a union, the condition is applied to **each member separately** — `ToArray<string | number>` is `string[] | number[]`, not `(string | number)[]`. That is how `Exclude` and `Extract` filter unions: `type Exclude<T, U> = T extends U ? never : T`.

### Template Literal Types {#template-literal-types}

**Template literal types** build string literal types with the same backtick syntax as template strings: `` `on${Capitalize<"click">}` `` is the type `"onClick"`, and when a union is inserted, every combination is produced; they are used to type event names, CSS values, route paths and API keys.

```ts tab
type Size = "sm" | "md" | "lg";
type Color = "primary" | "danger";
type ButtonClass = `btn-${Color}-${Size}`;               // 6 combinations
type EventName<T extends string> = `on${Capitalize<T>}`;
type CssLength = `${number}px` | `${number}rem`;
type ApiPath = `/api/${"users" | "orders"}/${number}`;

const cls: ButtonClass = "btn-danger-lg";
const ev: EventName<"submit"> = "onSubmit";
const width: CssLength = "12.5rem";
const path: ApiPath = "/api/orders/42";
console.log(cls, ev, width, path);
```

```text tab=Output
btn-danger-lg onSubmit 12.5rem /api/orders/42
```

```ts tab="Code with errors"
type CssLength = `${number}px` | `${number}rem`;
const width: CssLength = "12em";
type ApiPath = `/api/${"users" | "orders"}/${number}`;
const path: ApiPath = "/api/products/1";
```

```text tab="tsc output"
example.ts(2,7): error TS2322: Type '"12em"' is not assignable to type 'CssLength'.
example.ts(4,7): error TS2322: Type '"/api/products/1"' is not assignable to type '`/api/users/${number}` | `/api/orders/${number}`'.
```

The built-in string helpers are `Uppercase`, `Lowercase`, `Capitalize` and `Uncapitalize`.

## Interview Questions {#interview-questions}

#### What are mapped types?

**A mapped type** creates a new object type by looping over the keys of another type with `[K in keyof T]` and transforming each property's type or modifiers; the built-in `Partial`, `Readonly` and `Record` are mapped types.

Explained above: [Mapped Types](#mapped-types)

#### What are conditional types? What is the infer keyword?

**A conditional type** chooses a type based on a condition, written like a ternary: `T extends U ? X : Y` means "if `T` is assignable to `U`, the type is `X`, otherwise `Y`"; inside the condition, **`infer`** declares a type variable that TypeScript fills in by matching the pattern, so you can extract a part of a type, such as a function's return type or an array's element type.

Explained above: [Conditional Types and infer](#conditional-types-and-infer)

#### What are template literal types?

**Template literal types** build string literal types with the same backtick syntax as template strings: `` `on${Capitalize<"click">}` `` is the type `"onClick"`, and when a union is inserted, every combination is produced; they are used to type event names, CSS values, route paths and API keys.

Explained above: [Template Literal Types](#template-literal-types)

## References {#references}

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html), [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) and [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
