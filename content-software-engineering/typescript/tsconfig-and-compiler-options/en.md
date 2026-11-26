---
description: TypeScript notes on tsconfig and Compiler Options: tsconfig.json, target vs module, strict, strictNullChecks and noImplicitAny, skipLibCheck, paths and baseUrl.
updated: 2026-11-24
layout: concepts
---

### tsconfig.json {#tsconfig-json}

**`tsconfig.json` marks the root of a TypeScript project and contains the compiler options and the list of files to compile; running `tsc` with no arguments (or `tsc -p folder`) reads it, and editors use it so that type checking in the IDE matches the build.**

```json
{
  "compilerOptions": {
    "target": "ES2022",              // JavaScript version to emit
    "module": "esnext",              // module syntax of the output
    "moduleResolution": "bundler",   // how imports are found
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,                  // all strict checks
    "noEmit": true,                  // only type-check (the bundler emits JavaScript)
    "jsx": "react-jsx",
    "skipLibCheck": true,
    "paths": { "@/*": ["./src/*"] }  // import aliases
  },
  "include": ["src/**/*", "next-env.d.ts"],
  "exclude": ["node_modules"]
}
```

Create one with `npx tsc --init`; frameworks such as Next.js generate it for you.

### target vs module {#target-vs-module}

**`target` decides which JavaScript language version the output uses — newer syntax is rewritten for older targets — while `module` decides which module system the output uses for `import`/`export` (for example CommonJS `require` or ES `import`); they are independent settings.**

The same class compiled with two settings:

```ts
export class Account {
  #balance = 0;
  deposit(amount: number): number {
    this.#balance += amount;
    return this.#balance;
  }
}
export const greet = async (name: string): Promise<string> => `Hello, ${name}`;
```

```js tab="target ES2022, module commonjs"
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.greet = exports.Account = void 0;
class Account {
    #balance = 0;
    deposit(amount) {
        this.#balance += amount;
        return this.#balance;
    }
}
exports.Account = Account;
```

```js tab="target ES2017, module esnext"
var _Account_balance;
export class Account {
    constructor() {
        _Account_balance.set(this, 0);
    }
    deposit(amount) {
        __classPrivateFieldSet(this, _Account_balance, __classPrivateFieldGet(this, _Account_balance, "f") + amount, "f");
        return __classPrivateFieldGet(this, _Account_balance, "f");
    }
}
_Account_balance = new WeakMap();
```

(Both outputs are shortened; the ES2017 version also includes the two helper functions.) With `target ES2022`, the private field `#balance` is kept as is; with ES2017, which has no private fields, TypeScript emulates it with a `WeakMap`. The `module` setting changed `exports.Account = …` (CommonJS) into `export class Account` (ES modules).

`target` does **not** add polyfills for missing built-in APIs (such as `Array.prototype.at`); `lib` only tells the compiler which APIs to assume exist.

### strict, strictNullChecks and noImplicitAny {#strict-strictnullchecks-and-noimplicitany}

**`strict: true` turns on a whole family of strict checks; the two most important are `strictNullChecks`, which makes `null` and `undefined` separate types so that a possibly missing value must be checked before use, and `noImplicitAny`, which reports an error wherever TypeScript would silently fall back to the `any` type (usually untyped parameters).**

```ts tab="Code with errors"
function greet(name) {                            // noImplicitAny: parameter is any
  return "Hello " + name;
}
function findUser(id: number): { name: string } | undefined {
  return id === 1 ? { name: "Rahim" } : undefined;
}
console.log(findUser(2).name);                    // strictNullChecks: possibly undefined
let title: string = null;                         // strictNullChecks: null is not a string
```

```text tab="tsc output"
example.ts(1,16): error TS7006: Parameter 'name' implicitly has an 'any' type.
example.ts(7,13): error TS2532: Object is possibly 'undefined'.
example.ts(8,5): error TS2322: Type 'null' is not assignable to type 'string'.
```

Without `strict`, this file compiles with no errors, and the second `console.log` crashes at runtime with "Cannot read properties of undefined". The full list of options in the `strict` family is on [Strict Mode](/software-engineering/typescript/compilation-and-the-type-system#strict-mode). Turn `strict` on in every new project; when migrating JavaScript, enable the options one by one.

### skipLibCheck {#skiplibcheck}

**`skipLibCheck: true` tells the compiler not to type-check declaration files (`.d.ts`), mainly those in `node_modules`; your own code is still checked against them, but errors inside third-party type definitions — or conflicts between two libraries' types — no longer break the build, and compilation is faster.**

It is enabled by default in projects created by Next.js and Vite. The trade-off: a genuinely broken `.d.ts` file is not reported, which rarely matters in application code. Library authors sometimes keep it off to check their published types.

### paths and baseUrl {#paths-and-baseurl}

**`paths` maps import aliases to folders, so that `import { db } from "@/lib/db"` replaces long relative paths such as `"../../../lib/db"`; `baseUrl` sets a base folder for resolving non-relative imports and was traditionally used together with `paths`, but it is deprecated in TypeScript 6.0, and `paths` no longer needs it.**

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@components/*": ["./src/components/*"]
    }
  }
}
```

1. `paths` only affects **type checking and import resolution in the compiler**; the bundler or runtime must understand the same aliases (Next.js and Vite read `tsconfig.json` paths automatically; plain Node.js needs `package.json` `"imports"` or a loader).
2. Paths in `paths` are resolved relative to the `tsconfig.json` file when `baseUrl` is not set.
3. **TypeScript 6.0** deprecated `baseUrl`, because it also made every bare import (such as `"someModule"`) look in that folder, which caused confusing resolutions.

## Interview Questions {#interview-questions}

#### What is the purpose of tsconfig.json?

**`tsconfig.json` marks the root of a TypeScript project and contains the compiler options and the list of files to compile; running `tsc` with no arguments (or `tsc -p folder`) reads it, and editors use it so that type checking in the IDE matches the build.**

Explained above: [tsconfig.json](#tsconfig-json)

#### What is the difference between target and module?

**`target` decides which JavaScript language version the output uses — newer syntax is rewritten for older targets — while `module` decides which module system the output uses for `import`/`export` (for example CommonJS `require` or ES `import`); they are independent settings.**

Explained above: [target vs module](#target-vs-module)

#### What are strict, strictNullChecks and noImplicitAny?

**`strict: true` turns on a whole family of strict checks; the two most important are `strictNullChecks`, which makes `null` and `undefined` separate types so that a possibly missing value must be checked before use, and `noImplicitAny`, which reports an error wherever TypeScript would silently fall back to the `any` type (usually untyped parameters).**

Explained above: [strict, strictNullChecks and noImplicitAny](#strict-strictnullchecks-and-noimplicitany)

#### What is skipLibCheck?

**`skipLibCheck: true` tells the compiler not to type-check declaration files (`.d.ts`), mainly those in `node_modules`; your own code is still checked against them, but errors inside third-party type definitions — or conflicts between two libraries' types — no longer break the build, and compilation is faster.**

Explained above: [skipLibCheck](#skiplibcheck)

#### What are paths and baseUrl?

**`paths` maps import aliases to folders, so that `import { db } from "@/lib/db"` replaces long relative paths such as `"../../../lib/db"`; `baseUrl` sets a base folder for resolving non-relative imports and was traditionally used together with `paths`, but it is deprecated in TypeScript 6.0, and `paths` no longer needs it.**

Explained above: [paths and baseUrl](#paths-and-baseurl)

## References {#references}

- [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html) — TypeScript Handbook (`import type`, ES modules and CommonJS), accessed 2026-11-23
- [What is a tsconfig.json](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) and [TSConfig Reference](https://www.typescriptlang.org/tsconfig/) — TypeScript (target, module, strict, skipLibCheck, paths, sourceMap, declaration), accessed 2026-11-23
- [TypeScript 6.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html) — TypeScript (`baseUrl` deprecated), accessed 2026-11-23
- [Declaration Files: Introduction](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
