---
description: TypeScript notes on Declaration Files and Third-Party Types: Declaration Files (.d.ts), @types Packages and JavaScript Libraries.
updated: 2026-11-24
layout: concepts
---

### Declaration Files (.d.ts) {#declaration-files-d-ts}

**A declaration file (`.d.ts`) contains only type information — the types of a module's exports, with no implementation — so that TypeScript can type-check code that uses a JavaScript library; it is generated from TypeScript code with the `declaration` compiler option, or written by hand for untyped JavaScript.**

Compiling `account.ts` (the `Account` class on [tsconfig and Compiler Options](/software-engineering/typescript/tsconfig-and-compiler-options)) with `--declaration` produced this `account.d.ts`:

```ts
export declare class Account {
    #private;
    deposit(amount: number): number;
}
export declare const greet: (name: string) => Promise<string>;
```

1. Libraries publish `.js` files for runtime and `.d.ts` files for types, and point to them with the `"types"` field in `package.json`.
2. With `allowJs` and `declaration` (and `emitDeclarationOnly`), TypeScript can generate `.d.ts` files **from a JavaScript library** that has JSDoc comments.
3. A hand-written `.d.ts` for an untyped package: `declare module "legacy-lib" { export function run(): void; }` (see ambient declarations on [Declarations, Namespaces and Augmentation](/software-engineering/typescript/declarations-namespaces-and-augmentation)).

### @types Packages and JavaScript Libraries {#types-packages-and-javascript-libraries}

**`@types/*` packages are type definitions for JavaScript libraries that do not ship their own types; they are maintained by the community in the DefinitelyTyped repository and installed as development dependencies (for example `npm install -D @types/lodash`), after which TypeScript finds them automatically.**

**How to use a JavaScript library in TypeScript:**

1. **The library ships its own types** (most modern libraries: React 19, Zod, Axios): just install it — nothing else is needed.
2. **Types are in DefinitelyTyped:** install `@types/<library>` as a dev dependency (for example `@types/node`, `@types/express`).
3. **No types exist:** write a small declaration file, `declare module "old-lib";` (everything becomes `any`) or a more detailed `declare module "old-lib" { … }`.

## Interview Questions {#interview-questions}

#### What are declaration files (.d.ts)? How do you generate one?

**A declaration file (`.d.ts`) contains only type information — the types of a module's exports, with no implementation — so that TypeScript can type-check code that uses a JavaScript library; it is generated from TypeScript code with the `declaration` compiler option, or written by hand for untyped JavaScript.**

Explained above: [Declaration Files (.d.ts)](#declaration-files-d-ts)

#### What are @types packages? How do you use a JavaScript library in TypeScript?

**`@types/*` packages are type definitions for JavaScript libraries that do not ship their own types; they are maintained by the community in the DefinitelyTyped repository and installed as development dependencies (for example `npm install -D @types/lodash`), after which TypeScript finds them automatically.**

Explained above: [@types Packages and JavaScript Libraries](#types-packages-and-javascript-libraries)

## References {#references}

- [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html) — TypeScript Handbook (`import type`, ES modules and CommonJS), accessed 2026-11-23
- [What is a tsconfig.json](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) and [TSConfig Reference](https://www.typescriptlang.org/tsconfig/) — TypeScript (target, module, strict, skipLibCheck, paths, sourceMap, declaration), accessed 2026-11-23
- [Declaration Files: Introduction](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html) and [Consumption (@types)](https://www.typescriptlang.org/docs/handbook/declaration-files/consumption.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
