---
description: TypeScript notes on Declarations, Namespaces and Augmentation: Ambient Declarations (declare), Module Augmentation and Namespaces.
updated: 2026-11-24
layout: concepts
---

### Ambient Declarations (declare) {#ambient-declarations-declare}

**An ambient declaration** uses the `declare` keyword to tell TypeScript that a variable, function, class or module **exists at runtime** (created by another script, the environment or a library) and what its type is, without providing an implementation; it produces no JavaScript and usually lives in a `.d.ts` file.

```ts tab
declare const __APP_VERSION__: string;                 // injected by the bundler at build time
declare function trackEvent(name: string, data?: object): void;   // from a <script> tag
declare global {
  // add a property to a built-in type
  interface Window {
    dataLayer: unknown[];
  }
}
export {};

function boot() {
  console.log("declarations produce no JavaScript:", typeof boot);
}
boot();
```

```text tab=Output
declarations produce no JavaScript: function
```

**When to use `declare`:**

1. **Global values** created outside your TypeScript code: variables injected by a bundler (`__APP_VERSION__`), or a library loaded with a `<script>` tag.
2. **Typing an untyped JavaScript module:** `declare module "legacy-lib" { export function run(): void }` in a `.d.ts` file.
3. **Augmenting global or library types** (`declare global`, `declare module "express"`), shown next.

**`declare` only describes; it never creates** the value — if the value does not exist at runtime, the program crashes even though it compiles.

### Module Augmentation and Namespaces {#module-augmentation-and-namespaces}

**Module augmentation** adds new members to the types of an existing module (usually a library) by declaring the same module again with `declare module "name"` and using interface declaration merging; **namespaces** (`namespace App { … }`) are TypeScript's older way to group code under a name, from before ES modules, and are rarely used in new code.

```ts
// types/next-auth.d.ts — add fields to a library's types
import "next-auth";

declare module "next-auth" {
  interface Session {
    user: { id: string; role: "admin" | "user" };   // merged into the library's Session
  }
}
```

After this, `session.user.role` is typed everywhere in the application. The same technique is used for Express (`Request.user`), Vue and many other libraries.

**Namespaces:** today ES modules (`import`/`export`) do the same job of organising code and avoiding name collisions. A namespace that contains runtime code is not erasable syntax, so it is rejected by `erasableSyntaxOnly` and cannot run with Node.js type stripping. Namespaces still appear in older `.d.ts` files for libraries that expose a global object.

## Interview Questions {#interview-questions}

#### What are ambient declarations? When do you use declare?

**An ambient declaration** uses the `declare` keyword to tell TypeScript that a variable, function, class or module **exists at runtime** (created by another script, the environment or a library) and what its type is, without providing an implementation; it produces no JavaScript and usually lives in a `.d.ts` file.

Explained above: [Ambient Declarations (declare)](#ambient-declarations-declare)

#### What is module augmentation? What are namespaces?

**Module augmentation** adds new members to the types of an existing module (usually a library) by declaring the same module again with `declare module "name"` and using interface declaration merging; **namespaces** (`namespace App { … }`) are TypeScript's older way to group code under a name, from before ES modules, and are rarely used in new code.

Explained above: [Module Augmentation and Namespaces](#module-augmentation-and-namespaces)

## References {#references}

- [Declaration Merging: Module Augmentation](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation) and [Namespaces](https://www.typescriptlang.org/docs/handbook/namespaces.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
