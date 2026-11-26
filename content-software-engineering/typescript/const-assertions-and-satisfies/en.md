---
description: TypeScript notes on Const Assertions and satisfies: as vs satisfies, Const Assertion vs readonly.
updated: 2026-11-24
layout: concepts
---

### as vs satisfies {#as-vs-satisfies}

**`as Type` (a type assertion) tells the compiler to treat a value as that type, overriding its own inference — and it hides mistakes; `satisfies Type` (TypeScript 4.9+) checks that the value matches the type but keeps the value's own, more precise inferred type, so you get both validation and accurate autocompletion.**

```ts tab
type Color = "red" | "green" | "blue";
type Theme = Record<string, Color | [number, number, number]>;

const withAnnotation: Theme = { primary: "red", accent: [0, 128, 255] };
const withSatisfies = { primary: "red", accent: [0, 128, 255] } satisfies Theme;

// withAnnotation.primary.toUpperCase();   // error: could be a tuple, the type was widened to Theme
console.log(withSatisfies.primary.toUpperCase());   // OK: still known to be "red"
console.log(withSatisfies.accent[1]);               // OK: still known to be a tuple

const routes = { home: "/", profile: "/profile" } as const satisfies Record<string, `/${string}`>;
console.log(routes.profile);
```

```text tab=Output
RED
128
/profile
```

```ts tab="Code with errors"
type Color = "red" | "green" | "blue";
type Theme = { primary: Color; secondary: Color };
const asTheme = { primary: "red" } as Theme;            // as: the missing secondary is NOT reported
const checked = { primary: "red" } satisfies Theme;     // satisfies: the missing secondary IS reported
const wrong = { primary: "purple" } as Theme;           // as still rejects values that cannot match at all
```

```text tab="tsc output"
example.ts(4,36): error TS1360: Type '{ primary: "red"; }' does not satisfy the expected type 'Theme'.
  Property 'secondary' is missing in type '{ primary: "red"; }' but required in type 'Theme'.
example.ts(5,15): error TS2352: Conversion of type '{ primary: "purple"; }' to type 'Theme' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.
  Property 'secondary' is missing in type '{ primary: "purple"; }' but required in type 'Theme'.
```

With `as`, `asTheme.secondary` is typed as `Color` but is `undefined` at runtime. An assertion is accepted whenever the two types are "comparable" (one could be a subset of the other); only completely incompatible values, like `"purple"`, are rejected.

| Basis | `as` (type assertion) | `satisfies` |
| --- | --- | --- |
| What it does | `as` tells the compiler "trust me, this is the type". | `satisfies` asks the compiler "check that this matches the type". |
| Checking | `as` skips most checks, so invalid values can slip through. | `satisfies` reports a value that does not match. |
| Resulting type | With `as`, the variable gets the asserted (often wider) type. | With `satisfies`, the variable keeps its own precise inferred type. |

### Const Assertion vs readonly {#const-assertion-vs-readonly}

**`readonly` is a modifier on one property or array type that forbids reassignment; `as const` is applied to a whole expression and does two things at once — it makes every nested property and array deeply `readonly`, and it keeps every value as its narrow literal type instead of widening it.**

Examples are on [Narrowing and Widening](/software-engineering/typescript/narrowing-and-widening) (type widening and `as const`).

## Interview Questions {#interview-questions}

#### What is the difference between as and satisfies?

**`as Type` (a type assertion) tells the compiler to treat a value as that type, overriding its own inference — and it hides mistakes; `satisfies Type` (TypeScript 4.9+) checks that the value matches the type but keeps the value's own, more precise inferred type, so you get both validation and accurate autocompletion.**

Explained above: [as vs satisfies](#as-vs-satisfies)

#### What is the difference between a const assertion and readonly?

**`readonly` is a modifier on one property or array type that forbids reassignment; `as const` is applied to a whole expression and does two things at once — it makes every nested property and array deeply `readonly`, and it keeps every value as its narrow literal type instead of widening it.**

Explained above: [Const Assertion vs readonly](#const-assertion-vs-readonly)

## References {#references}

- [TypeScript 4.9: the satisfies operator](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html) — TypeScript release notes, accessed 2026-11-23
- [Everyday Types: Type Assertions and Non-null Assertion Operator](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
