---
description: TypeScript notes on Compiling and Debugging: Compiling and Running a TypeScript File, Debugging and Source Maps, .ts vs .tsx Files.
updated: 2026-11-24
layout: concepts
---

### Compiling and Running a TypeScript File {#compiling-and-running-a-typescript-file}

**Compile with the TypeScript compiler, `tsc file.ts` (or just `tsc` for a project with a `tsconfig.json`), which type-checks the code and writes a `.js` file that Node.js or a browser can run; in development, tools such as `tsx`, `ts-node` or a bundler compile on the fly, and `tsc --noEmit` is used in CI only to type-check.**

```bash
npm install --save-dev typescript
npx tsc hello.ts        # writes hello.js next to it
ls hello.*
node hello.js
```

```text tab=Output
hello.js
hello.ts
Hello, TypeScript
```

| Command | What it does |
| --- | --- |
| `tsc` | `tsc` compiles the whole project described by `tsconfig.json`. |
| `tsc --noEmit` | `tsc --noEmit` only type-checks, which is used in CI and with bundlers. |
| `tsc --watch` | `tsc --watch` recompiles whenever a file changes. |

### Debugging and Source Maps {#debugging-and-source-maps}

**A source map (`.js.map`) is a file that maps each position in the compiled JavaScript back to the original line and column in the TypeScript source; with source maps enabled, browser DevTools, Node.js and VS Code show and step through the TypeScript code, and error stack traces point to the `.ts` lines.**

```bash
npx tsc hello.ts --sourceMap --outDir mapped
ls mapped
```

```text tab=Output
hello.js
hello.js.map
```

The compiled `hello.js` ends with a comment, `//# sourceMappingURL=hello.js.map`, which tells the debugger where to find the map. **To debug:** enable `"sourceMap": true`, then set breakpoints in the `.ts` file in VS Code (a launch configuration running the compiled file or `tsx`), or in the DevTools Sources panel. Frameworks such as Next.js generate source maps automatically in development.

### .ts vs .tsx Files {#ts-vs-tsx-files}

**`.ts` files contain plain TypeScript, while `.tsx` files contain TypeScript with JSX (the HTML-like syntax used by React), so any file that returns JSX — React components, Next.js pages — must be `.tsx`; in a `.tsx` file the angle-bracket type assertion `<Type>value` cannot be used, because it looks like a JSX tag.**

```tsx
const value: unknown = "text";
const a = <string>value;      // in a .tsx file this is parsed as a JSX tag
const b = value as string;    // the as syntax works everywhere
```

```text tab="tsc output (.tsx file)"
cast.tsx(2,12): error TS17008: JSX element 'string' has no corresponding closing tag.
cast.tsx(4,1): error TS1005: '</' expected.
```

**Tip:** in a `.tsx` file a generic arrow function is written `<T,>(x: T) => x`, so that `<T>` is not read as a JSX tag.

## Interview Questions {#interview-questions}

#### How do you compile and run a TypeScript file?

**Compile with the TypeScript compiler, `tsc file.ts` (or just `tsc` for a project with a `tsconfig.json`), which type-checks the code and writes a `.js` file that Node.js or a browser can run; in development, tools such as `tsx`, `ts-node` or a bundler compile on the fly, and `tsc --noEmit` is used in CI only to type-check.**

Explained above: [Compiling and Running a TypeScript File](#compiling-and-running-a-typescript-file)

#### How do you debug TypeScript? What is a source map?

**A source map (`.js.map`) is a file that maps each position in the compiled JavaScript back to the original line and column in the TypeScript source; with source maps enabled, browser DevTools, Node.js and VS Code show and step through the TypeScript code, and error stack traces point to the `.ts` lines.**

Explained above: [Debugging and Source Maps](#debugging-and-source-maps)

#### What is the difference between .ts and .tsx files?

**`.ts` files contain plain TypeScript, while `.tsx` files contain TypeScript with JSX (the HTML-like syntax used by React), so any file that returns JSX — React components, Next.js pages — must be `.tsx`; in a `.tsx` file the angle-bracket type assertion `<Type>value` cannot be used, because it looks like a JSX tag.**

Explained above: [.ts vs .tsx Files](#ts-vs-tsx-files)

## References {#references}

- [What is a tsconfig.json](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) and [TSConfig Reference](https://www.typescriptlang.org/tsconfig/) — TypeScript (target, module, strict, skipLibCheck, paths, sourceMap, declaration), accessed 2026-11-23
- [JSX](https://www.typescriptlang.org/docs/handbook/jsx.html) — TypeScript Handbook (`.tsx` files and the `as` operator), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
