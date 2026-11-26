---
description: TypeScript notes on User-Defined Type Guards and Safe Narrowing: User-Defined Type Guards (is), Narrowing unknown Safely.
updated: 2026-11-24
layout: concepts
---

### User-Defined Type Guards (is) {#user-defined-type-guards-is}

**A user-defined type guard** is a function that returns a boolean and whose return type is a **type predicate**, `value is Type`; when it returns `true`, TypeScript narrows the argument to that type in the calling code. The `is` keyword is what turns a normal boolean function into a type guard.

```ts tab
interface Cat {
  kind: "cat";
  meow(): string;
}
interface Dog {
  kind: "dog";
  bark(): string;
}
type Pet = Cat | Dog;

function isCat(pet: Pet): pet is Cat {           // a type predicate
  return pet.kind === "cat";
}
function speak(pet: Pet): string {
  return isCat(pet) ? pet.meow() : pet.bark();   // narrowed in both branches
}
console.log(speak({ kind: "cat", meow: () => "Meow" }), speak({ kind: "dog", bark: () => "Woof" }));

const values = ["a", null, "b", undefined, "c"];
const strings = values.filter((v): v is string => v != null);   // string[], not (string | null | undefined)[]
console.log(strings.map((s) => s.toUpperCase()));
```

```text tab=Output
Meow Woof
[ 'A', 'B', 'C' ]
```

**Pitfall:** TypeScript **trusts** the predicate — if the function's logic is wrong, the narrowing is wrong too. (Since TypeScript 5.5, simple filters such as `values.filter((v) => v != null)` infer the predicate automatically.)

### Narrowing unknown Safely {#narrowing-unknown-safely}

**Never assert an `unknown` value; check it step by step at runtime — `typeof`, `Array.isArray`, `in` and property checks, usually inside a type guard function — or validate it with a schema library such as Zod, which also gives the TypeScript type.**

```ts tab
interface User {
  id: number;
  name: string;
  tags: string[];
}
function isUser(data: unknown): data is User {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "number" &&
    "name" in data &&
    typeof data.name === "string" &&
    "tags" in data &&
    Array.isArray(data.tags) &&
    data.tags.every((t) => typeof t === "string")
  );
}
function parseUser(json: string): User {
  const data: unknown = JSON.parse(json);
  if (!isUser(data)) throw new Error("Invalid user data");
  return data;                                     // narrowed to User
}
console.log(parseUser('{"id": 1, "name": "Rahim", "tags": ["admin"]}').name);
try {
  parseUser('{"id": "1", "name": "Rahim"}');
} catch (e) {
  console.log((e as Error).message);
}
```

```text tab=Output
Rahim
Invalid user data
```

Schema-validation libraries (such as Zod) generate this kind of check from a schema and derive the TypeScript type from it, so the check and the type cannot drift apart.

**An assertion function** is another form: `function assertIsUser(x: unknown): asserts x is User { if (!isUser(x)) throw … }` narrows `x` for the rest of the scope after the call.

## Interview Questions {#interview-questions}

#### What is a user-defined type guard? What is the is keyword?

**A user-defined type guard** is a function that returns a boolean and whose return type is a **type predicate**, `value is Type`; when it returns `true`, TypeScript narrows the argument to that type in the calling code. The `is` keyword is what turns a normal boolean function into a type guard.

Explained above: [User-Defined Type Guards (is)](#user-defined-type-guards-is)

#### How do you narrow an unknown value safely?

**Never assert an `unknown` value; check it step by step at runtime — `typeof`, `Array.isArray`, `in` and property checks, usually inside a type guard function — or validate it with a schema library such as Zod, which also gives the TypeScript type.**

Explained above: [Narrowing unknown Safely](#narrowing-unknown-safely)

## References {#references}

- [TypeScript 5.5: inferred type predicates](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html) — TypeScript release notes, accessed 2026-11-23
- [Narrowing: using type predicates and the never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
