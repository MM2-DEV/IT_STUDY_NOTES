---
description: TypeScript notes on What TypeScript Is and Why It Is Used: What TypeScript Is, Advantages of TypeScript, Disadvantages of TypeScript, JavaScript vs TypeScript.
updated: 2026-11-24
layout: concepts
---

### What Is TypeScript? {#what-typescript-is}

**TypeScript** is a statically typed superset of JavaScript, developed by Microsoft, that adds optional type annotations to JavaScript and is compiled (transpiled) to plain JavaScript before it runs.

1. **Superset:** every valid JavaScript program is also a valid TypeScript program; TypeScript only *adds* syntax (types).
2. **Statically typed:** types are checked **before** the code runs, by the TypeScript compiler (`tsc`) or by the editor.
3. **Compiled to JavaScript:** browsers and Node.js run JavaScript, so the types are removed and plain JavaScript is produced.

The compiler catches a wrong argument before the program is ever run:

```ts tab
function total(price: number, qty: number): number {
  return price * qty;
}
total("250", 3);
```

```text tab="tsc output"
a1err.ts(4,7): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

### Advantages of TypeScript {#advantages-of-typescript}

**TypeScript is used** to find type errors while writing code instead of at runtime, and to make large JavaScript code bases easier to understand, refactor and maintain.

1. **Early error detection:** mistakes such as a wrong argument type, a misspelt property or a possibly `null` value are reported in the editor and at build time, not by users in production.
2. **Better editor support:** because the editor knows the types, it gives accurate autocompletion, go-to-definition, inline documentation and safe "rename symbol" refactoring.
3. **Self-documenting code:** a function signature such as `getUser(id: number): Promise<User>` tells the reader exactly what goes in and what comes out.
4. **Safer refactoring:** when a type changes (for example, a field is renamed), every place that must change shows an error.
5. **Scales to large teams:** shared types act as contracts between modules, between frontend and backend, and between team members.

### Disadvantages of TypeScript {#disadvantages-of-typescript}

**The disadvantages of TypeScript** are an extra build step, a learning curve, more code to write, and type safety that exists only at compile time.

1. **Build step:** the code must be compiled (or have its types stripped) before it runs, which adds tooling and configuration (`tsconfig.json`).
2. **Learning curve:** generics, conditional types and complex type errors take time to learn.
3. **No runtime safety:** types are erased, so data from an API, a form or `JSON.parse` is **not** checked at runtime; you still need validation (for example with Zod).
4. **False confidence:** `any`, type assertions (`as`) and the non-null assertion (`!`) can switch checking off silently.

### JavaScript vs TypeScript {#javascript-vs-typescript}

**JavaScript** is a dynamically typed language that runs directly in browsers and Node.js, while **TypeScript** is a statically typed superset of JavaScript that must be compiled to JavaScript and checks types before the code runs.

| Basis | JavaScript | TypeScript |
| --- | --- | --- |
| Typing | JavaScript is dynamically typed: a variable's type is known only at runtime. | TypeScript is statically typed: types are checked at compile time. |
| Error detection | Type errors appear at runtime, when the code executes. | Type errors appear in the editor and at build time. |
| Execution | JavaScript runs directly in browsers and Node.js. | TypeScript is compiled (or type-stripped) to JavaScript before it runs. |
| Type features | JavaScript has no interfaces, generics, enums or type aliases. | TypeScript adds interfaces, type aliases, generics, enums, unions and utility types. |

**Pitfall:** rest parameters, arrow functions and classes are **JavaScript** features (ES2015+), not TypeScript features; do not list them as differences.

## Interview Questions {#interview-questions}

#### What is TypeScript?

**TypeScript** is a statically typed superset of JavaScript, developed by Microsoft, that adds optional type annotations to JavaScript and is compiled (transpiled) to plain JavaScript before it runs.

Explained above: [What Is TypeScript?](#what-typescript-is)

#### Why do we use TypeScript, and what are its advantages?

**TypeScript is used** to find type errors while writing code instead of at runtime, and to make large JavaScript code bases easier to understand, refactor and maintain.

Explained above: [Advantages of TypeScript](#advantages-of-typescript)

#### What are the disadvantages of using TypeScript?

**The disadvantages of TypeScript** are an extra build step, a learning curve, more code to write, and type safety that exists only at compile time.

Explained above: [Disadvantages of TypeScript](#disadvantages-of-typescript)

#### What are the differences between JavaScript and TypeScript?

**JavaScript** is a dynamically typed language that runs directly in browsers and Node.js, while **TypeScript** is a statically typed superset of JavaScript that must be compiled to JavaScript and checks types before the code runs.

Explained above: [JavaScript vs TypeScript](#javascript-vs-typescript)

## References {#references}

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript (official documentation), accessed 2026-11-23
- [Modules: TypeScript](https://nodejs.org/api/typescript.html) — Node.js documentation (type stripping enabled by default in 23.6.0 and 22.18.0, stable in 24.12.0), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
