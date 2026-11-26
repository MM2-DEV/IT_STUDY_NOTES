---
description: JavaScript notes on Bundle Size and Loading: Reducing Bundle Size and Tree Shaking.
updated: 2026-11-24
layout: concepts
---

### Reducing Bundle Size and Tree Shaking {#reducing-bundle-size-and-tree-shaking}

**Reduce the bundle by sending only the code the current page needs: split the code by route and load the rest lazily, remove unused code with tree shaking, minify and compress the output, and replace or remove heavy dependencies. Tree shaking** is the bundler step that removes exports that are never imported, which works because ES module imports are static.

1. **Analyse first:** use a bundle analyser (for example `@next/bundle-analyzer` or `rollup-plugin-visualizer`) to see which packages are largest.
2. **Code splitting:** split by route (frameworks such as Next.js do this automatically) and by feature.
3. **Lazy loading:** load heavy components and libraries with dynamic `import()`, `React.lazy` or `next/dynamic` only when they are needed.
4. **Tree shaking:** use ES module imports and import only the named exports you use (`import { formatDate } from "./utils"`), not a whole module object; avoid libraries that are not tree-shakeable.
5. **Smaller dependencies:** replace large libraries with smaller ones or native APIs (for example `Intl` and native `Date` methods instead of a large date library).

## Interview Questions {#interview-questions}

#### How do you reduce the JavaScript bundle size? What is tree shaking?

**Reduce the bundle by sending only the code the current page needs: split the code by route and load the rest lazily, remove unused code with tree shaking, minify and compress the output, and replace or remove heavy dependencies. Tree shaking** is the bundler step that removes exports that are never imported, which works because ES module imports are static.

Explained above: [Reducing Bundle Size and Tree Shaking](#reducing-bundle-size-and-tree-shaking)

## References {#references}

- [Tree shaking](https://developer.mozilla.org/en-US/docs/Glossary/Tree_shaking) — MDN Web Docs, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
