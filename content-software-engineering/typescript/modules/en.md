---
description: TypeScript notes on Modules: Modules, import type vs Normal Import.
updated: 2026-11-24
layout: concepts
---

### Modules {#modules-2}

**A module is any TypeScript file that contains a top-level `import` or `export`; it has its own scope, and only what it exports can be used by other files. TypeScript uses the standard JavaScript (ES) module syntax and also type-checks what is imported and exported, including types and interfaces.**

```ts
// math.ts
export const PI = 3.14159;
export function area(r: number): number {
  return PI * r * r;
}
// types can be exported too
export interface Shape {
  kind: "circle" | "square";
}
export default class Calculator {}

// app.ts
import Calculator, { area, PI, type Shape } from "./math";
const s: Shape = { kind: "circle" };
console.log(area(2), PI, new Calculator(), s);
```

1. A file **without** any `import`/`export` is a **script**: its top-level declarations are global, which can cause name clashes between files. Adding `export {}` turns it into a module.
2. **Classification:** today there are **ES modules** (`import`/`export`) and **CommonJS** (`require`/`module.exports`, Node.js's older system); the `module` compiler option chooses what the output uses. In TypeScript 1.x, "internal modules" (now **namespaces**) and "external modules" (now just **modules**) were the old names.
3. To make a class usable outside its module, `export` it (named or default).

The full comparison of named and default exports and of CommonJS and ES modules is on [Modules](/software-engineering/javascript/modules).

### import type vs Normal Import {#import-type-vs-normal-import}

**`import type { User } from "./types"` imports only the type information and is always removed from the compiled JavaScript, while a normal import may import runtime values (functions, classes, constants) and is kept in the output; marking type-only imports makes it explicit that no runtime code is needed, avoids accidental side effects and circular dependencies, and is required by settings such as `verbatimModuleSyntax` and by tools that compile one file at a time.**

```ts
import type { User } from "./models";               // erased completely
import { formatUser, type Role } from "./models";   // formatUser is kept; Role is erased
```

## Interview Questions {#interview-questions}

#### What are modules in TypeScript?

**A module is any TypeScript file that contains a top-level `import` or `export`; it has its own scope, and only what it exports can be used by other files. TypeScript uses the standard JavaScript (ES) module syntax and also type-checks what is imported and exported, including types and interfaces.**

Explained above: [Modules](#modules-2)

#### What is the difference between import type and a normal import?

**`import type { User } from "./types"` imports only the type information and is always removed from the compiled JavaScript, while a normal import may import runtime values (functions, classes, constants) and is kept in the output; marking type-only imports makes it explicit that no runtime code is needed, avoids accidental side effects and circular dependencies, and is required by settings such as `verbatimModuleSyntax` and by tools that compile one file at a time.**

Explained above: [import type vs Normal Import](#import-type-vs-normal-import)

## References {#references}

- [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html) — TypeScript Handbook (`import type`, ES modules and CommonJS), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
