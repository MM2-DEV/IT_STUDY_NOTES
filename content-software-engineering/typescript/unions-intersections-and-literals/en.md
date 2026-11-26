---
description: TypeScript notes on Unions, Intersections and Literals: Union Types, Intersection Types, | vs &, Literal Types, Discriminated Unions.
updated: 2026-11-24
layout: concepts
---

### Union Types {#union-types}

**A union type** (`A | B`) describes a value that can be **one of several types**, such as `string | number`; you can use only the members common to all the types until you narrow the value to one specific type.

```ts tab
type Id = number | string;
function formatId(id: Id): string {
  // id.toUpperCase();                      // error: not available on number
  if (typeof id === "string") return id.toUpperCase();   // narrowed to string
  return `#${id.toString().padStart(4, "0")}`;           // narrowed to number
}
console.log(formatId("ab-7"), formatId(42));
let result: string | null = null;            // a common union: "maybe a value"
result = "loaded";
console.log(result.length);
```

```text tab=Output
AB-7 #0042
6
```

### Intersection Types {#intersection-types}

**An intersection type** (`A & B`) combines several types into one that has **all** the members of every type at the same time; it is used to compose object types, for example adding timestamps or permissions to an existing type.

```ts tab
type HasId = { id: number };
type Timestamps = { createdAt: Date; updatedAt: Date };
type Product = HasId & Timestamps & { name: string; price: number };
const p: Product = {
  id: 1,
  name: "Pen",
  price: 20,
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-02-01"),
};
console.log(Object.keys(p));
type Impossible = string & number;           // no value is both: this is never
const check: Impossible extends never ? "never" : "not never" = "never";
console.log(check);
```

```text tab=Output
[ 'id', 'name', 'price', 'createdAt', 'updatedAt' ]
never
```

### | vs & {#vs}

**`|` (union) means "either A or B" — the value has to match at least one of the types, so you can only use what they have in common; `&` (intersection) means "both A and B" — the value must match all of the types, so it has every member of each.**

```ts tab
type A = string | number;
type B = number | boolean;
type C = A & B;                    // the members that are in both unions: number
const c: C = 42;
type Cat = { meow(): void; name: string };
type Dog = { bark(): void; name: string };
function speak(pet: Cat | Dog) {   // union: only name is common
  console.log(pet.name);
}
const robo: Cat & Dog = {
  name: "RoboPet",
  meow() {},
  bark() {},
}; // intersection: needs everything
speak(robo);
console.log(typeof c);
```

```text tab=Output
RoboPet
number
```

**Output question:** `type C = (string | number) & (number | boolean)` is `number` — the intersection keeps only the members that appear in both unions.

### Literal Types {#literal-types}

**A literal type** is a type that allows exactly **one specific value**, such as the string `"admin"`, the number `404` or `true`; combined into unions they describe a fixed set of allowed values, like a lightweight enum.

```ts tab="Code with errors"
type Direction = "up" | "down" | "left" | "right";
type HttpSuccess = 200 | 201 | 204;
function move(d: Direction) {
  return d;
}
move("up");
move("forward");                          // not one of the allowed values
let code: HttpSuccess = 201;
code = 404;
```

```text tab="tsc output"
example.ts(7,6): error TS2345: Argument of type '"forward"' is not assignable to parameter of type 'Direction'.
example.ts(9,1): error TS2322: Type '404' is not assignable to type 'HttpSuccess'.
```

Literal unions give **autocompletion** in the editor and catch typos at compile time. They are erased at runtime (unlike enums) and work with Node.js type stripping.

### Discriminated Unions {#discriminated-unions}

**A discriminated (tagged) union** is a union of object types that all share a common property with a different **literal** value in each — the discriminant, usually `kind`, `type` or `status`; checking that property with `if` or `switch` tells TypeScript exactly which member you have, so it narrows the type automatically.

```ts tab
type ApiState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function render(state: ApiState): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return `Loaded ${state.data.length} items`; // data is available here
    case "error":
      return `Error: ${state.message}`; // message is available here
    default: {
      const unhandled: never = state;                             // exhaustiveness check
      return unhandled;
    }
  }
}
console.log(render({ status: "loading" }));
console.log(render({ status: "success", data: ["a", "b"] }));
console.log(render({ status: "error", message: "Network down" }));
```

```text tab=Output
Loading...
Loaded 2 items
Error: Network down
```

**Why it matters:** it makes impossible states impossible — a `"loading"` state cannot have `data`, and an `"error"` state must have a `message`. It is used for API request states, Redux actions (`{ type: "ADD_ITEM"; payload: … }`), form steps and payment results. The `never` check makes the compiler report every `switch` that forgets a new member.

## Interview Questions {#interview-questions}

#### What is a union type?

**A union type** (`A | B`) describes a value that can be **one of several types**, such as `string | number`; you can use only the members common to all the types until you narrow the value to one specific type.

Explained above: [Union Types](#union-types)

#### What is an intersection type?

**An intersection type** (`A & B`) combines several types into one that has **all** the members of every type at the same time; it is used to compose object types, for example adding timestamps or permissions to an existing type.

Explained above: [Intersection Types](#intersection-types)

#### What is the difference between | and &?

**`|` (union) means "either A or B" — the value has to match at least one of the types, so you can only use what they have in common; `&` (intersection) means "both A and B" — the value must match all of the types, so it has every member of each.**

Explained above: [| vs &](#vs)

#### What are literal types?

**A literal type** is a type that allows exactly **one specific value**, such as the string `"admin"`, the number `404` or `true`; combined into unions they describe a fixed set of allowed values, like a lightweight enum.

Explained above: [Literal Types](#literal-types)

#### What is a discriminated union?

**A discriminated (tagged) union** is a union of object types that all share a common property with a different **literal** value in each — the discriminant, usually `kind`, `type` or `status`; checking that property with `if` or `switch` tells TypeScript exactly which member you have, so it narrows the type automatically.

Explained above: [Discriminated Unions](#discriminated-unions)

## References {#references}

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) — TypeScript Handbook (interfaces, optional and readonly properties, extending, intersections), accessed 2026-11-23
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (typeof, truthiness, equality, in, instanceof, discriminated unions, never), accessed 2026-11-23
- [Literal Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
