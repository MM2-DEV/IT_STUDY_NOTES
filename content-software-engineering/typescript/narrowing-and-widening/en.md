---
description: TypeScript notes on Narrowing and Widening: Type Narrowing and Type Guards, Type Widening and as const.
updated: 2026-11-24
layout: concepts
---

### Type Narrowing and Type Guards {#type-narrowing-and-type-guards}

**Type narrowing** is TypeScript's ability to work out a more specific type for a value inside a block of code, based on checks the code performs; **a type guard** is the check that does it — `typeof`, `instanceof`, `in`, equality checks, truthiness checks, `Array.isArray`, or a custom function that returns `value is Type`.

```ts tab
class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
type Fish = { swim(): string };
type Bird = { fly(): string };

function describe(value: string | number | Date | null | string[]) {
  if (value === null) return "nothing";                              // equality
  if (typeof value === "string") return `text of length ${value.length}`;  // typeof
  if (typeof value === "number") return `number ${value.toFixed(1)}`;
  if (value instanceof Date) return `date ${value.getFullYear()}`;   // instanceof
  return `array of ${value.length}`;                                 // what remains: string[]
}
function move(animal: Fish | Bird) {
  return "swim" in animal ? animal.swim() : animal.fly();           // in operator
}
function handle(err: unknown) {
  if (err instanceof ApiError) return `API ${err.status}: ${err.message}`;
  if (err instanceof Error) return `Error: ${err.message}`;
  return "unknown error";
}
console.log(
  describe(null),
  "|",
  describe("hi"),
  "|",
  describe(3.14159),
  "|",
  describe(new Date("2026-05-01")),
  "|",
  describe(["a"]),
);
console.log(move({ swim: () => "swimming" }), move({ fly: () => "flying" }));
console.log(
  handle(new ApiError(404, "Not found")),
  "|",
  handle(new Error("boom")),
  "|",
  handle("oops"),
);
```

```text tab=Output
nothing | text of length 2 | number 3.1 | date 2026 | array of 1
swimming flying
API 404: Not found | Error: boom | unknown error
```

| Type guard | Checks | Narrows to |
| --- | --- | --- |
| `typeof x === "string"` | `typeof` checks primitives: string, number, boolean, bigint, symbol, undefined, function, object. | `typeof` narrows to that primitive type. |
| `x instanceof Date` | `instanceof` checks whether an object was created by a class or constructor. | `instanceof` narrows to that class. |
| `"swim" in animal` | `in` checks whether an object has a property. | `in` narrows to the union members that have that property. |
| `isUser(x): x is User` | A user-defined guard runs your own check. | A user-defined guard narrows to the type in its `is` clause. |

User-defined guards (`value is Type`) and assertion functions are on [User-Defined Type Guards and Safe Narrowing](/software-engineering/typescript/user-defined-type-guards-and-safe-narrowing).

**Pitfall:** `typeof null === "object"`, so `typeof x === "object"` does not exclude `null` — check `x !== null` too. Narrowing also does not survive into callbacks that run later if the variable can change (copy it to a `const` first).

### Type Widening and as const {#type-widening-and-as-const}

**Type widening** is TypeScript's behaviour of inferring a more general type than the literal value — `let x = "admin"` is inferred as `string`, not `"admin"`, because a `let` may change; **`as const`** stops widening: it makes TypeScript infer the narrowest literal types and makes objects and arrays deeply `readonly`.

```ts tab
let role = "admin";                // widened to string
const fixedRole = "admin";         // const: literal type "admin"
const user = { role: "admin" };    // property widened to string
const user2 = { role: "admin" } as const;          // readonly role: "admin"
const sizes = ["S", "M", "L"] as const;            // readonly ["S", "M", "L"]
type Size = (typeof sizes)[number];                // "S" | "M" | "L"

function setRole(r: "admin" | "user") {
  return r;
}
// setRole(user.role);             // error: string is not assignable to "admin" | "user"
console.log(setRole(user2.role), setRole(fixedRole));
const s: Size = "M";
console.log(sizes.length, s, typeof role);
```

```text tab=Output
admin admin
3 M string
```

```ts tab="Code with errors"
const user = { role: "admin" };
function setRole(r: "admin" | "user") {
  return r;
}
setRole(user.role);
const sizes = ["S", "M"] as const;
sizes.push("XL");
```

```text tab="tsc output"
example.ts(5,9): error TS2345: Argument of type 'string' is not assignable to parameter of type '"admin" | "user"'.
example.ts(7,7): error TS2339: Property 'push' does not exist on type 'readonly ["S", "M"]'.
```

1. **Why widening happens:** a `let` variable or an object property can be changed later, so TypeScript assumes it may hold any string.
2. **`as const` uses:** creating a list of allowed values once and deriving a union type from it (`(typeof sizes)[number]`), configuration objects, route maps, and replacing enums with `as const` objects.
3. **`as const` vs `readonly`:** `readonly` marks one property; `as const` makes **every** nested property readonly **and** keeps literal types.

## Interview Questions {#interview-questions}

#### What is type narrowing? What is a type guard?

**Type narrowing** is TypeScript's ability to work out a more specific type for a value inside a block of code, based on checks the code performs; **a type guard** is the check that does it — `typeof`, `instanceof`, `in`, equality checks, truthiness checks, `Array.isArray`, or a custom function that returns `value is Type`.

Explained above: [Type Narrowing and Type Guards](#type-narrowing-and-type-guards)

#### What is type widening? What does as const do?

**Type widening** is TypeScript's behaviour of inferring a more general type than the literal value — `let x = "admin"` is inferred as `string`, not `"admin"`, because a `let` may change; **`as const`** stops widening: it makes TypeScript infer the narrowest literal types and makes objects and arrays deeply `readonly`.

Explained above: [Type Widening and as const](#type-widening-and-as-const)

## References {#references}

- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (typeof, truthiness, equality, in, instanceof, discriminated unions, never), accessed 2026-11-23
- [Literal Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript 3.4: const assertions](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html) — TypeScript release notes, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
