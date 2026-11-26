---
description: TypeScript notes on Interfaces and Type Aliases: Interfaces, Type Aliases, type vs interface, Function Types in Interfaces.
updated: 2026-11-24
layout: concepts
---

### Interfaces {#interfaces}

**An interface** is a named description of the **shape of an object** — the properties it must have, their types, and its methods — which TypeScript uses to check that objects, function parameters and classes match that shape; it exists only at compile time and produces no JavaScript.

```ts tab
interface User {
  id: number;
  name: string;
  email?: string;                       // optional
  readonly createdAt: Date;             // cannot be reassigned
  greet(): string;                      // a method
}
const user: User = {
  id: 1,
  name: "Rahim",
  createdAt: new Date("2026-01-15"),
  greet() {
    return `Hi, I am ${this.name}`;
  },
};
function printUser(u: User): void {
  console.log(u.id, u.name, u.email ?? "no email", u.greet());
}
printUser(user);
```

```text tab=Output
1 Rahim no email Hi, I am Rahim
```

```ts tab="Code with errors"
interface User {
  id: number;
  name: string;
}
const a: User = { id: 1 };
const b: User = {
  id: 1,
  name: "Rahim",
  age: 30,
};
```

```text tab="tsc output"
example.ts(5,7): error TS2741: Property 'name' is missing in type '{ id: number; }' but required in type 'User'.
example.ts(9,3): error TS2353: Object literal may only specify known properties, and 'age' does not exist in type 'User'.
```

1. A missing required property is an error, and so is an **extra property** in an object literal (excess property checking), which catches typos.
2. Interfaces are **structural**: any object with the right shape matches, even if it was not declared with that interface.
3. A class can promise to follow an interface with `implements` (see [The implements Keyword](/software-engineering/typescript/inheritance-and-abstraction#the-implements-keyword)).

### Type Aliases {#type-aliases}

**A type alias** gives a name to any type with the `type` keyword — an object shape, but also a union, a tuple, a function type, a primitive or a computed type — so that the type can be reused and read easily.

```ts tab
type ID = number | string;                          // a union
type Point = { x: number; y: number };              // an object shape
type Pair = [string, number];                       // a tuple
type Formatter = (value: number) => string;         // a function type
type Status = "idle" | "loading" | "success";       // literal union

const id: ID = "A-7";
const p: Point = { x: 3, y: 4 };
const pair: Pair = ["age", 30];
const taka: Formatter = (v) => `৳${v.toFixed(2)}`;
let current: Status = "loading";
console.log(id, p, pair, taka(99.5), current);
```

```text tab=Output
A-7 { x: 3, y: 4 } [ 'age', 30 ] ৳99.50 loading
```

**When to use a type alias:** for unions (`"idle" | "loading"`), tuples, function types, primitive aliases, and types built with mapped or conditional types — none of which an interface can express.

### type vs interface {#type-vs-interface}

**Both can describe the shape of an object, and in most object cases either works;** the differences are that an **interface** can only describe object shapes but can be reopened and merged (declaration merging) and is extended with `extends`, while a **type alias** can name any type — unions, tuples, primitives, mapped and conditional types — cannot be merged, and is combined with `&`.

```ts tab="Code with errors"
interface Box {
  width: number;
}
// interfaces with the same name merge
interface Box {
  height: number;
}
const box: Box = { width: 10, height: 5 };

type Size = { width: number };
type Size = { height: number };           // a type alias cannot be declared twice
```

```text tab="tsc output"
example.ts(10,6): error TS2300: Duplicate identifier 'Size'.
example.ts(11,6): error TS2300: Duplicate identifier 'Size'.
```

| Basis | `interface` | `type` alias |
| --- | --- | --- |
| What it can describe | An interface can describe only object shapes (including functions and classes). | A type alias can describe any type: objects, unions, tuples, primitives, functions, mapped and conditional types. |
| Extending | An interface is extended with `extends`. | A type alias is combined with an intersection `&`. |
| Declaration merging | Two interfaces with the same name are merged into one. | Two type aliases with the same name are a "Duplicate identifier" error. |
| Unions | An interface cannot be a union. | A type alias can be a union, such as `"a" \| "b"`. |
| Conflicting members | Extending an interface with an incompatible property type is an error. | Intersecting incompatible property types silently produces `never`. |

**Which to choose:** many teams use **`interface` for object shapes** (especially public APIs and library types that users may want to extend) and **`type` for everything else** (unions, tuples, function types, utility-type results). The most important thing is to be consistent.

### Function Types in Interfaces {#function-types-in-interfaces}

**Yes: an interface can describe a function with a call signature, `(params): ReturnType`, written without a name; it can also describe a function that has extra properties, or a constructor with a construct signature (`new (...)`).**

```ts tab
interface Comparator {
  (a: number, b: number): number;          // a call signature
}
interface Counter {
  (): number;                               // callable
  reset(): void;                            // and has a method
  count: number;                            // and a property
}
const ascending: Comparator = (a, b) => a - b;
console.log([30, 10, 20].sort(ascending));

const counter = (() => ++counter.count) as Counter;
counter.count = 0;
counter.reset = () => {
  counter.count = 0;
};
counter();
counter();
console.log(counter.count);
type Comparator2 = (a: number, b: number) => number;   // the same with a type alias
const descending: Comparator2 = (a, b) => b - a;
console.log([30, 10, 20].sort(descending));
```

```text tab=Output
[ 10, 20, 30 ]
2
[ 30, 20, 10 ]
```

For a plain function, a type alias (`type Comparator = (a: number, b: number) => number`) is shorter and more common; the interface form is useful when the function also has properties.

## Interview Questions {#interview-questions}

#### What is an interface in TypeScript?

**An interface** is a named description of the **shape of an object** — the properties it must have, their types, and its methods — which TypeScript uses to check that objects, function parameters and classes match that shape; it exists only at compile time and produces no JavaScript.

Explained above: [Interfaces](#interfaces)

#### What is a type alias?

**A type alias** gives a name to any type with the `type` keyword — an object shape, but also a union, a tuple, a function type, a primitive or a computed type — so that the type can be reused and read easily.

Explained above: [Type Aliases](#type-aliases)

#### What is the difference between type and interface?

**Both can describe the shape of an object, and in most object cases either works;** the differences are that an **interface** can only describe object shapes but can be reopened and merged (declaration merging) and is extended with `extends`, while a **type alias** can name any type — unions, tuples, primitives, mapped and conditional types — cannot be merged, and is combined with `&`.

Explained above: [type vs interface](#type-vs-interface)

#### Can an interface define a function type?

**Yes: an interface can describe a function with a call signature, `(params): ReturnType`, written without a name; it can also describe a function that has extra properties, or a constructor with a construct signature (`new (...)`).**

Explained above: [Function Types in Interfaces](#function-types-in-interfaces)

## References {#references}

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) — TypeScript Handbook (interfaces, optional and readonly properties, extending, intersections), accessed 2026-11-23
- [Everyday Types: Differences Between Type Aliases and Interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces) — TypeScript Handbook, accessed 2026-11-23
- [Declaration Merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
