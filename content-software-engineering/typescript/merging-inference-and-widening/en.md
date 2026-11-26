---
description: TypeScript notes on Merging, Inference and Widening: Output: Merged User Interfaces, Output: Inferred Type of a const String, Output: Partial<User>, Output: Generic Constraint with Extra Properties, Output: Object Literal vs as const.
updated: 2026-11-24
layout: concepts
---

### Output: Merged User Interfaces {#output-merged-user-interfaces}

**Yes: two interface declarations with the same name are merged (declaration merging), so `User` requires both `name` and `age`, and the object `{ name: "John", age: 25 }` compiles.**

```ts tab
interface User {
  name: string;
}
interface User {
  age: number;
}
const user: User = {
  name: "John",
  age: 25,
};
console.log(user);
```

```text tab=Output
{ name: 'John', age: 25 }
```

Leaving out either property would be an error, because the merged interface requires both. With `type User = …` declared twice, it would not compile ("Duplicate identifier").

### Output: Inferred Type of a const String {#output-inferred-type-of-a-const-string}

**The inferred type is the literal type `"success"`, not `string`: a `const` can never change, so TypeScript keeps the exact value as its type; with `let`, it would be widened to `string`.**

```ts tab="Code with errors"
export {};                             // a module: avoids a clash with the DOM's global "status"
const status = "success";
let mutable = "success";
const showConst: "x" = status;         // assigning to another literal makes the error show the inferred type
const showLet: "x" = mutable;
```

```text tab="tsc output"
example.ts(4,7): error TS2322: Type '"success"' is not assignable to type '"x"'.
example.ts(5,7): error TS2322: Type 'string' is not assignable to type '"x"'.
```

### Output: Partial<User> {#output-partial-user}

**`UpdatedUser` becomes `{ id?: number; name?: string }`: `Partial` makes every property of `User` optional, so any subset of the properties — even an empty object — is valid, while unknown properties and wrong types are still errors.**

```ts tab="Code with errors"
type User = { id: number; name: string };
type UpdatedUser = Partial<User>;
const a: UpdatedUser = {};
const b: UpdatedUser = { name: "Nadia" };
const c: UpdatedUser = { id: "1" };
const d: UpdatedUser = { email: "x@example.com" };
```

```text tab="tsc output"
example.ts(5,26): error TS2322: Type 'string' is not assignable to type 'number'.
example.ts(6,26): error TS2353: Object literal may only specify known properties, and 'email' does not exist in type 'Partial<User>'.
```

Lines 3 and 4 compile; only the wrong type (`id: "1"`) and the unknown property (`email`) are errors.

### Output: Generic Constraint with Extra Properties {#output-generic-constraint-with-extra-properties}

**Yes, it compiles and returns `1`: the constraint only requires that `T` has an `id` of type `number`; `T` is inferred as `{ id: number; name: string }`, and extra properties are allowed because the argument's type is the type parameter itself, not the constraint.**

```ts tab
function getValue<T extends { id: number }>(value: T) {
  return value.id;
}
console.log(getValue({ id: 1, name: "John" }));
```

```text tab=Output
1
```

```ts tab="Code with errors"
function getValue<T extends { id: number }>(value: T) {
  return value.id;
}
getValue({ name: "John" });
getValue({ id: "1" });
```

```text tab="tsc output"
example.ts(4,12): error TS2353: Object literal may only specify known properties, and 'name' does not exist in type '{ id: number; }'.
example.ts(5,12): error TS2322: Type 'string' is not assignable to type 'number'.
```

### Output: Object Literal vs as const {#output-object-literal-vs-as-const}

**Without `as const`, the type is `{ role: string }` — the property is widened to `string` and can be changed; with `as const`, the type is `{ readonly role: "admin" }` — the literal value is kept as the type and the property is read-only.**

```ts tab="Code with errors"
const user = {
  role: "admin",
};
const user2 = {
  role: "admin",
} as const;
user.role = "guest";                     // allowed: role is string
user2.role = "guest";                    // error: readonly
const show1: "x" = user.role;            // reveals: string
const show2: "x" = user2.role;           // reveals: "admin"
```

```text tab="tsc output"
example.ts(8,7): error TS2540: Cannot assign to 'role' because it is a read-only property.
example.ts(9,7): error TS2322: Type 'string' is not assignable to type '"x"'.
example.ts(10,7): error TS2322: Type '"admin"' is not assignable to type '"x"'.
```

**Why it matters:** a function that accepts `"admin" | "user"` accepts `user2.role` but not `user.role`. The full explanation of widening and `as const` is on [Narrowing and Widening](/software-engineering/typescript/narrowing-and-widening).

## Interview Questions {#interview-questions}

#### Q4. Will two interfaces named User, one with name and one with age, compile with an object that has both?

**Yes: two interface declarations with the same name are merged (declaration merging), so `User` requires both `name` and `age`, and the object `{ name: "John", age: 25 }` compiles.**

Explained above: [Output: Merged User Interfaces](#output-merged-user-interfaces)

#### Q5. What is the inferred type of const status = "success"?

**The inferred type is the literal type `"success"`, not `string`: a `const` can never change, so TypeScript keeps the exact value as its type; with `let`, it would be widened to `string`.**

Explained above: [Output: Inferred Type of a const String](#output-inferred-type-of-a-const-string)

#### Q6. What happens with type UpdatedUser = Partial<User>?

**`UpdatedUser` becomes `{ id?: number; name?: string }`: `Partial` makes every property of `User` optional, so any subset of the properties — even an empty object — is valid, while unknown properties and wrong types are still errors.**

Explained above: [Output: Partial<User>](#output-partial-user)

#### Q7. Will getValue({ id: 1, name: "John" }) compile with T extends { id: number }?

**Yes, it compiles and returns `1`: the constraint only requires that `T` has an `id` of type `number`; `T` is inferred as `{ id: number; name: string }`, and extra properties are allowed because the argument's type is the type parameter itself, not the constraint.**

Explained above: [Output: Generic Constraint with Extra Properties](#output-generic-constraint-with-extra-properties)

#### Q8. What is the difference between { role: "admin" } and { role: "admin" } as const?

**Without `as const`, the type is `{ role: string }` — the property is widened to `string` and can be changed; with `as const`, the type is `{ readonly role: "admin" }` — the literal value is kept as the type and the property is read-only.**

Explained above: [Output: Object Literal vs as const](#output-object-literal-vs-as-const)

## References {#references}

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — TypeScript Handbook, accessed 2026-11-23
- [Declaration Merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html) — TypeScript Handbook, accessed 2026-11-23
- [Everyday Types: Literal Types and Literal Inference](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
