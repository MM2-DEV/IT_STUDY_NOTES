---
description: JavaScript notes on Modules: Modules, import and export, Named vs Default Exports, Dynamic import(), Top-Level await, CommonJS vs ES Modules.
updated: 2026-11-24
layout: concepts
---

### Modules, import and export {#modules-import-and-export}

**A module** is a JavaScript file with its own scope that explicitly **exports** the values other files may use and **imports** what it needs from other modules; ES modules (ES2015) use the `export` and `import` keywords, and they make code reusable, organised and free of global-variable conflicts.

```js tab="math.mjs"
export const PI = 3.14159; // named export
// named export
export function area(r) {
  return PI * r * r;
}
// default export (one per module)
export default function circumference(r) {
  return 2 * PI * r;
}
```

```js tab="main.mjs"
import circumference, { area, PI as pi } from "./math.mjs"; // default + named (renamed)
import * as math from "./math.mjs"; // namespace import
console.log(
  area(2).toFixed(2),
  circumference(1).toFixed(2),
  pi,
  Object.keys(math),
);
const { default: circ } = await import("./math.mjs"); // dynamic import + top-level await
console.log(circ(2).toFixed(2));
```

```text tab="node main.mjs"
12.57 6.28 3.14159 [ 'PI', 'area', 'default' ]
12.57
```

**Why modules are needed:**

1. **Encapsulation:** each file has its own scope; nothing becomes global by accident.
2. **Reuse and organisation:** code is split into small files with clear dependencies.
3. **Optimisation:** bundlers can remove unused exports (**tree shaking**) and split code into chunks.

**Properties of ES modules:** they are always in strict mode; top-level `this` is `undefined`; each module is evaluated **only once**, no matter how many files import it; and imports are hoisted and resolved before the code runs. In the browser, use `<script type="module">`; in Node.js, use the `.mjs` extension or `"type": "module"` in `package.json`.

### Named vs Default Exports {#named-vs-default-exports}

**A module can have many named exports, which must be imported with their exact names in braces (`import { area } from …`), but only one default export, which can be imported with any name and without braces (`import anything from …`).**

| Basis | Named export | Default export |
| --- | --- | --- |
| Number per module | A module can have any number of named exports. | A module can have only one default export. |
| Import syntax | A named export is imported in braces: `import { area } from "./math.mjs"`. | A default export is imported without braces: `import circumference from "./math.mjs"`. |
| Import name | A named export must be imported with its exact name, or renamed with `as`. | A default export can be given any name by the importer. |

Many teams prefer named exports for consistency; frameworks such as Next.js require a **default** export for `page.tsx` and `layout.tsx`.

### Dynamic import() {#dynamic-import}

**Dynamic import, `import("./module.js")`,** loads a module at runtime, only when it is needed, and returns a promise that resolves to the module object; unlike a static `import` statement, it can be used inside functions and conditions.

```js
button.addEventListener("click", async () => {
  const { exportToExcel } = await import("./excel-export.js"); // downloaded only on click
  exportToExcel(data);
});
```

**Uses:**

1. **Code splitting and lazy loading:** load heavy features (a chart library, an editor, an export tool) only when the user needs them, which makes the first page load faster. `React.lazy` and Next.js `next/dynamic` are built on it.
2. **Conditional loading:** load a polyfill or a language file only when required.
3. **Loading ES modules from CommonJS code** in Node.js.

### Top-Level await {#top-level-await}

**Top-level `await` (ES2022)** lets you use `await` at the top level of an **ES module**, outside any async function; the module then waits for the promise before it finishes loading, and modules that import it wait too.

In the `main.mjs` example above, `await import("./math.mjs")` is used at the top level. It is useful for loading configuration, connecting to a database or loading a dynamic dependency before a module is used. It works **only in modules**, not in classic scripts or CommonJS files, where you write an async IIFE instead: `(async () => { await … })();`. **Caution:** a slow top-level `await` delays every module that imports it.

### CommonJS vs ES Modules {#commonjs-vs-es-modules}

**CommonJS** is Node.js's original module system, which loads modules synchronously with `require()` and exports with `module.exports`; **ES modules** are the official JavaScript standard (`import`/`export`), work in both browsers and Node.js, are analysed before running (which enables tree shaking) and export live bindings.

```js tab="counter.cjs"
let count = 0;
module.exports = {
  count,
  increment() {
    count++;
    return count;
  },
};
```

```js tab="use-cjs.cjs"
const counter = require("./counter.cjs"); // CommonJS: require, synchronous
counter.increment();
console.log(counter.count); // a copy of the value at export time
```

```text tab="node use-cjs.cjs"
0
```

The same counter written as an ES module shows the updated value:

```js tab="live.mjs"
export let count = 0;
export function increment() {
  count++;
}
```

```js tab="use-live.mjs"
import { count, increment } from "./live.mjs";
increment();
console.log(count); // ES modules export live bindings
```

```text tab="node use-live.mjs"
1
```

| Basis | CommonJS | ES modules |
| --- | --- | --- |
| Syntax | CommonJS uses `require()` and `module.exports`. | ES modules use `import` and `export`. |
| Loading | CommonJS loads modules synchronously, at runtime. | ES modules are parsed and linked before the code runs, and can load asynchronously. |
| Exported values | CommonJS exports a copy of the value at export time (for primitives). | ES modules export live bindings that always show the current value. |
| Top-level `await` | CommonJS does not support top-level `await`. | ES modules support top-level `await`. |

## Interview Questions {#interview-questions}

#### What are modules? How do you import and export?

**A module** is a JavaScript file with its own scope that explicitly **exports** the values other files may use and **imports** what it needs from other modules; ES modules (ES2015) use the `export` and `import` keywords, and they make code reusable, organised and free of global-variable conflicts.

Explained above: [Modules, import and export](#modules-import-and-export)

#### What is the difference between named exports and default exports?

**A module can have many named exports, which must be imported with their exact names in braces (`import { area } from …`), but only one default export, which can be imported with any name and without braces (`import anything from …`).**

Explained above: [Named vs Default Exports](#named-vs-default-exports)

#### What is dynamic import, and what is it used for?

**Dynamic import, `import("./module.js")`,** loads a module at runtime, only when it is needed, and returns a promise that resolves to the module object; unlike a static `import` statement, it can be used inside functions and conditions.

Explained above: [Dynamic import()](#dynamic-import)

#### What is top-level await?

**Top-level `await` (ES2022)** lets you use `await` at the top level of an **ES module**, outside any async function; the module then waits for the promise before it finishes loading, and modules that import it wait too.

Explained above: [Top-Level await](#top-level-await)

#### What is the difference between CommonJS and ES modules?

**CommonJS** is Node.js's original module system, which loads modules synchronously with `require()` and exports with `module.exports`; **ES modules** are the official JavaScript standard (`import`/`export`), work in both browsers and Node.js, are analysed before running (which enables tree shaking) and export live bindings.

Explained above: [CommonJS vs ES Modules](#commonjs-vs-es-modules)

## References {#references}

- [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — MDN Web Docs (export, import, default exports, dynamic import, top-level await), accessed 2026-11-23
- [Modules: ECMAScript modules](https://nodejs.org/api/esm.html) and [Modules: CommonJS modules](https://nodejs.org/api/modules.html) — Node.js documentation, accessed 2026-11-23
- [Introduction to Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) — Node.js documentation, accessed 2026-11-23
- [ECMAScript Language Specification](https://tc39.es/ecma262/) — Ecma International TC39, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
