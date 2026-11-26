---
description: JavaScript notes on Tooling, Runtimes and Other Questions: Babel and Polyfills, Node.js.
updated: 2026-11-24
layout: concepts
---

### Babel and Polyfills {#babel-and-polyfills}

**Babel** is a JavaScript **compiler (transpiler)** that converts modern JavaScript (and JSX or TypeScript) into older JavaScript that older browsers can run; **a polyfill** is code that adds a missing **built-in feature** (such as `Array.prototype.at` or `Promise`) to an environment that does not have it, by implementing it in JavaScript.

Syntax cannot be polyfilled (an old browser cannot parse `?.`), and a missing API cannot be transpiled away, so projects use both (for example Babel with `core-js`). A polyfill checks first and adds the feature only if it is missing:

```js
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, "at", {
    value: function (index) {
      const i = Math.trunc(index) || 0;
      return this[i < 0 ? this.length + i : i];
    },
    writable: true,
    configurable: true,
  });
}
```

### Node.js {#node-js}

**Node.js** is an open-source JavaScript **runtime** built on Chrome's V8 engine that runs JavaScript outside the browser — on servers and in command-line tools — and provides APIs for files, networking and processes, with an event-driven, non-blocking I/O model.

1. It uses the **same event loop** model as the browser (implemented with the libuv library), which makes it efficient for I/O-heavy work such as APIs, real-time chat and streaming.
2. It is **not** good for CPU-heavy work on the main thread (image processing, big calculations), unless that work is moved to **worker threads**.
3. It comes with **npm**, the largest package registry.
4. Node.js has no DOM or `window`; it has `globalThis`, `process`, `Buffer`, `fs`, `http` and modules.

## Interview Questions {#interview-questions}

#### What is Babel? What is a polyfill?

**Babel** is a JavaScript **compiler (transpiler)** that converts modern JavaScript (and JSX or TypeScript) into older JavaScript that older browsers can run; **a polyfill** is code that adds a missing **built-in feature** (such as `Array.prototype.at` or `Promise`) to an environment that does not have it, by implementing it in JavaScript.

Explained above: [Babel and Polyfills](#babel-and-polyfills)

#### What is Node.js?

**Node.js** is an open-source JavaScript **runtime** built on Chrome's V8 engine that runs JavaScript outside the browser — on servers and in command-line tools — and provides APIs for files, networking and processes, with an event-driven, non-blocking I/O model.

Explained above: [Node.js](#node-js)

## References {#references}

- [Polyfill](https://developer.mozilla.org/en-US/docs/Glossary/Polyfill) — MDN Web Docs, accessed 2026-11-23
- [What is Babel?](https://babeljs.io/docs/) — Babel documentation, accessed 2026-11-23
- [Introduction to Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) — Node.js documentation, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
