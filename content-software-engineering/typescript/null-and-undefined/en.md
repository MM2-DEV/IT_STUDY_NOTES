---
description: TypeScript notes on null and undefined: null vs undefined, Checking for null and undefined.
updated: 2026-11-24
layout: concepts
---

### null vs undefined {#null-vs-undefined}

**`undefined`** means a value has not been assigned (a missing property, an uninitialised variable, a missing argument), while **`null`** means a value has been **deliberately** set to "no value". With `strictNullChecks` on, both are separate types that must be included explicitly, for example `string | null`.

```ts tab
let a: string | undefined;          // declared, not assigned
let b: string | null = null;        // deliberately empty
console.log(a, b, typeof a, typeof b, null == undefined, null === undefined);
```

```text tab=Output
undefined null undefined object true false
```

`null == undefined` is `true` (loose equality treats them as equal), but `null === undefined` is `false`, and `typeof null` is `"object"` (a long-standing JavaScript quirk).

**`strictNullChecks`:** when it is **off**, `null` and `undefined` can be assigned to every type (the source of many runtime crashes). When it is **on** (part of `strict`), they must be included in the type, and the compiler forces a check:

```ts tab
function upper(s: string | null) {
  return s.toUpperCase();
}
```

```text tab="tsc output"
nullerr.ts(2,10): error TS18047: 's' is possibly 'null'.
```

### Checking for null and undefined {#checking-for-null-and-undefined}

**Use `value == null`** (loose equality), which is true for both `null` and `undefined` but not for `0`, `""` or `false`; use `?.` (optional chaining) to read through possibly missing values, and `??` (nullish coalescing) to supply a default.

```ts tab
function greet(name?: string | null) {
  if (name == null) return "Hello, guest";   // catches both null and undefined
  return `Hello, ${name}`;
}
console.log(greet(), greet(null), greet(""), greet("Nadia"));

const count: number | null = 0;
console.log(count ? "has value" : "empty");      // wrong check: 0 is falsy
console.log(count != null ? "has value" : "empty");
console.log(count ?? 10);
```

```text tab=Output
Hello, guest Hello, guest Hello,  Hello, Nadia
empty
has value
0
```

1. **Pitfall — truthiness check:** `if (value)` also rejects `0`, `""`, `false` and `NaN`, which are real values. Above, `count` is `0`, but the truthy check says "empty".
2. `value == null` and `value != null` check exactly `null` and `undefined`.
3. `user?.address?.city` returns `undefined` instead of throwing when `user` or `address` is missing.
4. `count ?? 10` uses `10` only when `count` is `null` or `undefined`; `count || 10` would wrongly replace `0`.
5. After the check, TypeScript **narrows** the type: inside `if (name != null)`, `name` is `string`.

## Interview Questions {#interview-questions}

#### What is the difference between null and undefined in TypeScript?

**`undefined`** means a value has not been assigned (a missing property, an uninitialised variable, a missing argument), while **`null`** means a value has been **deliberately** set to "no value". With `strictNullChecks` on, both are separate types that must be included explicitly, for example `string | null`.

Explained above: [null vs undefined](#null-vs-undefined)

#### How do you check for null and undefined in TypeScript?

**Use `value == null`** (loose equality), which is true for both `null` and `undefined` but not for `0`, `""` or `false`; use `?.` (optional chaining) to read through possibly missing values, and `??` (nullish coalescing) to supply a default.

Explained above: [Checking for null and undefined](#checking-for-null-and-undefined)

## References {#references}

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript (official documentation), accessed 2026-11-23
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (the `never` type and exhaustiveness checking), accessed 2026-11-23
- [strict](https://www.typescriptlang.org/tsconfig/#strict) — TSConfig Reference, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. aershov24 says `null` and `undefined` can be assigned to any type; that is true only when `strictNullChecks` is off (TypeScript Handbook, `strictNullChecks`).
2. aershov24 checks for `null` and `undefined` with a truthiness test, which also rejects `0`, `""` and `false`; this page uses `value == null` (verified above).
