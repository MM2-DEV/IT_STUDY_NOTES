---
description: TypeScript notes on Parameters: Optional, Default and Rest Parameters, Destructured Parameters, Optional Parameters vs Optional Properties.
updated: 2026-11-24
layout: concepts
---

### Optional, Default and Rest Parameters {#optional-default-and-rest-parameters}

**An optional parameter (`name?: string`) may be left out and has the type `string | undefined`; a default parameter (`qty = 1`) is optional and gets its default value when the argument is missing or `undefined` (its type is inferred from the default); a rest parameter (`...nums: number[]`) collects any number of remaining arguments into a typed array.**

```ts tab
function greet(name: string, title?: string): string {     // optional
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}
function price(amount: number, qty = 1, currency = "BDT"): string {   // defaults: types inferred
  return `${amount * qty} ${currency}`;
}
function sum(label: string, ...nums: number[]): string {   // rest: a typed array
  return `${label}: ${nums.reduce((a, b) => a + b, 0)}`;
}
console.log(greet("Rahim"), "|", greet("Nadia", "Dr."));
console.log(price(100), "|", price(100, 3), "|", price(100, undefined, "USD"));
console.log(sum("total", 1, 2, 3), "|", sum("empty"));
```

```text tab=Output
Hello, Rahim | Hello, Dr. Nadia
100 BDT | 300 BDT | 100 USD
total: 6 | empty: 0
```

```ts tab="Code with errors"
function wrong(title?: string, name: string) {}            // optional before required
function sum(...nums: number[]) {}
sum(1, "2");
```

```text tab="tsc output"
example.ts(1,32): error TS1016: A required parameter cannot follow an optional parameter.
example.ts(3,8): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

1. **Optional parameters must come after the required ones.** (A parameter with a default value can be anywhere; to use its default in the middle, pass `undefined`.)
2. An optional parameter must be checked before use, because it can be `undefined`.
3. A rest parameter must be last and must have an array (or tuple) type.

### Destructured Parameters {#destructured-parameters}

**Put the type after the whole destructuring pattern, not inside it: `function f({ name, age }: { name: string; age: number })`, or better, use a named type: `function f({ name, age }: User)`; default values go inside the pattern.**

```ts tab
interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}
function renderButton({ label, variant = "primary", disabled = false }: ButtonProps): string {
  return `<button class="${variant}"${disabled ? " disabled" : ""}>${label}</button>`;
}
console.log(renderButton({ label: "Save" }));
console.log(renderButton({ label: "Cancel", variant: "secondary", disabled: true }));
function connect(
  { host, port }: { host: string; port: number } = { host: "localhost", port: 5432 },
) {
  return `${host}:${port}`;
}
console.log(connect());
```

```text tab=Output
<button class="primary">Save</button>
<button class="secondary" disabled>Cancel</button>
localhost:5432
```

**Pitfall:** `function f({ name: string })` does **not** type `name` — inside a destructuring pattern, `name: string` means "rename `name` to a variable called `string`". This is exactly how React component props are typed.

### Optional Parameters vs Optional Properties {#optional-parameters-vs-optional-properties}

**An optional parameter (`f(x?: number)`) is an argument the caller may leave out of a function call; an optional property (`{ x?: number }`) is a property an object may leave out; both use `?` and both add `undefined` to the type.**

## Interview Questions {#interview-questions}

#### What are optional, default and rest parameters?

**An optional parameter (`name?: string`) may be left out and has the type `string | undefined`; a default parameter (`qty = 1`) is optional and gets its default value when the argument is missing or `undefined` (its type is inferred from the default); a rest parameter (`...nums: number[]`) collects any number of remaining arguments into a typed array.**

Explained above: [Optional, Default and Rest Parameters](#optional-default-and-rest-parameters)

#### How do you type a destructured parameter?

**Put the type after the whole destructuring pattern, not inside it: `function f({ name, age }: { name: string; age: number })`, or better, use a named type: `function f({ name, age }: User)`; default values go inside the pattern.**

Explained above: [Destructured Parameters](#destructured-parameters)

#### What is the difference between optional parameters and optional properties?

**An optional parameter (`f(x?: number)`) is an argument the caller may leave out of a function call; an optional property (`{ x?: number }`) is a property an object may leave out; both use `?` and both add `undefined` to the type.**

Explained above: [Optional Parameters vs Optional Properties](#optional-parameters-vs-optional-properties)

## References {#references}

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) — TypeScript Handbook (function types, optional parameters, overloads, rest parameters, void, generic functions and constraints), accessed 2026-11-23
- [Everyday Types: Functions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions) — TypeScript Handbook (contextual typing), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
