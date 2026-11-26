---
description: TypeScript notes on Arrays, Tuples and Enums: Array Types, Tuples, Enums, String vs Numeric Enums.
updated: 2026-11-24
layout: concepts
---

### Array Types {#array-types}

**An array type** describes a list whose elements all have the same type; it is written as `Type[]` or, equivalently, `Array<Type>`.

```ts tab=Code
const ids: number[] = [1, 2, 3];
const names: Array<string> = ["Rahim", "Karim"];
const mixed: (string | number)[] = [1, "two", 3];
const frozen: readonly number[] = [10, 20];
ids.push(4);
console.log(ids, names.map((n) => n.length), mixed, frozen);
```

```text tab=Output
[ 1, 2, 3, 4 ] [ 5, 5 ] [ 1, 'two', 3 ] [ 10, 20 ]
```

```ts tab="Code with errors"
const ids: number[] = [1, 2, 3];
ids.push("4");
const frozen: readonly number[] = [10, 20];
frozen.push(30);
```

```text tab="tsc output"
arrays-err.ts(2,10): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
arrays-err.ts(4,8): error TS2339: Property 'push' does not exist on type 'readonly number[]'.
```

1. `(string | number)[]` is an array whose elements may be strings or numbers; note the brackets — `string | number[]` would mean "a string or an array of numbers".
2. `readonly number[]` (or `ReadonlyArray<number>`) removes the mutating methods `push`, `pop` and `splice`.
3. Array methods are typed: `names.map((n) => n.length)` knows that `n` is a `string` and the result is `number[]`.

### Tuples {#tuples}

**A tuple** is a fixed-length array in which each position has its own type, written as `[Type1, Type2, …]`; it is used when the position of each value has a meaning, such as `[id, name]` or React's `[value, setValue]`.

```ts tab
let user: [number, string] = [1, "Rahim"];
const [id, userName] = user;
let point: [x: number, y: number, z?: number] = [3, 4];
let row: [string, ...number[]] = ["marks", 80, 75, 90];
console.log(id, userName, point.length, row.slice(1));
function useToggle(initial: boolean): [boolean, () => void] {
  let value = initial;
  return [
    value,
    () => {
      value = !value;
    },
  ];
}
const [on, toggle] = useToggle(false);
console.log(on, typeof toggle);
```

```text tab=Output
1 Rahim 2 [ 80, 75, 90 ]
false function
```

1. **Labelled elements** (`[x: number, y: number]`) document each position.
2. **Optional elements** (`z?: number`) may be left out.
3. **Rest elements** (`[string, ...number[]]`) allow a variable number of items at the end.

```ts tab
let user: [number, string] = ["Rahim", 1];
let pair: [number, string] = [1, "a", true];
let t: [number, string] = [1, "a"];
t.push(99);
console.log(t);
```

```text tab="tsc output"
tuple-err.ts(1,31): error TS2322: Type 'string' is not assignable to type 'number'.
tuple-err.ts(1,40): error TS2322: Type 'number' is not assignable to type 'string'.
tuple-err.ts(2,5): error TS2322: Type '[number, string, boolean]' is not assignable to type '[number, string]'.
  Source has 3 element(s) but target allows only 2.
```

```text tab="node output"
[ 1, 'a', 99 ]
```

**Pitfall:** `push` on a tuple is **not** an error, so `t` ends up with three elements. Use `readonly [number, string]` to prevent it.

### Enums {#enums}

**An enum** is a TypeScript feature that defines a set of named constants, such as `enum Role { Admin, User }`; unlike most TypeScript features, an enum is **not** erased — it is compiled into a real JavaScript object that exists at runtime.

```ts tab
enum DemoEnum {
  Milk = 1,
  Curd,
  Butter,
  Cheese,
}
let item: DemoEnum = DemoEnum.Butter;
console.log(item);                 // numeric value
console.log(DemoEnum[3]);          // reverse mapping: name from value
enum Direction {
  Up, // starts at 0
  Down,
}
console.log(Direction.Up, Direction.Down);
```

```text tab=Output
3
Butter
0 1
```

`Milk` is set to `1`, so the following members are numbered automatically: `Curd = 2`, `Butter = 3`, `Cheese = 4`. Without an initialiser, the first member is `0`. The compiler turns `enum Direction { Up, Down }` into this JavaScript:

```js
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
})(Direction || (Direction = {}));
```

This object maps both ways — name to value **and** value to name — which is why `DemoEnum[3]` gives `"Butter"` (**reverse mapping**).

**Follow-up — why many teams avoid enums today:**

1. Enums generate runtime code, while the rest of TypeScript is erased.
2. Node.js type stripping does not support them: `node file.ts` fails with `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX: TypeScript enum is not supported in strip-only mode`, and the compiler option `erasableSyntaxOnly` (TypeScript 5.8+) reports them as errors.
3. The usual alternative is a **union of string literals** or an **`as const` object**:

```ts tab
const Role = { Admin: "admin", User: "user" } as const;
type Role = (typeof Role)[keyof typeof Role];   // "admin" | "user"
const r: Role = Role.Admin;
console.log(r);
```

```text tab=Output
admin
```

### String vs Numeric Enums {#string-vs-numeric-enums}

**In a numeric enum** the members have number values, which are auto-incremented and have a reverse mapping (value to name); **in a string enum** every member must be initialised with a string, the values are readable when logged, and there is no reverse mapping.

```ts tab
enum Direction {
  Up,
  Down,
}
console.log(Direction.Up, Direction.Down);
enum Status {
  Active = "ACTIVE",
  Blocked = "BLOCKED",
}
console.log(Status.Active, (Status as any)["ACTIVE"]);
```

```text tab=Output
0 1
ACTIVE undefined
```

| Basis | Numeric enum | String enum |
| --- | --- | --- |
| Values | Numeric enum members have number values. | String enum members have string values. |
| Reverse mapping | A numeric enum has a reverse mapping, so `Direction[0]` is `"Up"`. | A string enum has no reverse mapping. |

**Recommendation:** when an enum is needed, prefer a string enum (clear values, safer); in new code consider a union of string literals instead.

## Interview Questions {#interview-questions}

#### What is an array type, and how do you write it?

**An array type** describes a list whose elements all have the same type; it is written as `Type[]` or, equivalently, `Array<Type>`.

Explained above: [Array Types](#array-types)

#### How do you define a tuple?

**A tuple** is a fixed-length array in which each position has its own type, written as `[Type1, Type2, …]`; it is used when the position of each value has a meaning, such as `[id, name]` or React's `[value, setValue]`.

Explained above: [Tuples](#tuples)

#### What is an enum, and how does it work?

**An enum** is a TypeScript feature that defines a set of named constants, such as `enum Role { Admin, User }`; unlike most TypeScript features, an enum is **not** erased — it is compiled into a real JavaScript object that exists at runtime.

Explained above: [Enums](#enums)

#### What is the difference between string and numeric enums?

**In a numeric enum** the members have number values, which are auto-incremented and have a reverse mapping (value to name); **in a string enum** every member must be initialised with a string, the values are readable when logged, and there is no reverse mapping.

Explained above: [String vs Numeric Enums](#string-vs-numeric-enums)

## References {#references}

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript (official documentation), accessed 2026-11-23
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Enums](https://www.typescriptlang.org/docs/handbook/enums.html) — TypeScript Handbook, accessed 2026-11-23
- [erasableSyntaxOnly](https://www.typescriptlang.org/tsconfig/erasableSyntaxOnly.html) — TSConfig Reference, accessed 2026-11-23
- [TypeScript 5.8 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html) — the `erasableSyntaxOnly` option, accessed 2026-11-23
- [Modules: TypeScript](https://nodejs.org/api/typescript.html) — Node.js documentation (type stripping enabled by default in 23.6.0 and 22.18.0, stable in 24.12.0), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
