---
description: JavaScript notes on ES6 and Later Editions: ES6 and Its Major Features, Template Literals and Tagged Templates.
updated: 2026-11-24
layout: concepts
---

### ES6 and Its Major Features {#es6-and-its-major-features}

**ES6 (ECMAScript 2015)** is the 2015 edition of the JavaScript standard and the biggest update in the language's history; it added `let` and `const`, arrow functions, classes, template literals, destructuring, default, rest and spread parameters, modules, promises, `Map` and `Set`, symbols, iterators and generators. Since then a smaller edition has been published every year (ES2016, ES2017, …).

```js tab
// let / const
const name = "Rahim",
  items = 3;
const total = (price, qty = 1) => price * qty; // arrow function, default parameter
const msg = `${name} has ${items} items`; // template literal
const { a, ...rest } = { a: 1, b: 2, c: 3 }; // destructuring + rest
const merged = [...[1, 2], ...[3]]; // spread
// class, Map
class Cart {
  constructor() {
    this.items = new Map();
  }
}
const p = Promise.resolve("done"); // Promise
console.log(total(100, 2), msg, a, rest, merged, new Cart().items.size);
p.then(console.log);
```

```text tab=Output
200 Rahim has 3 items 1 { b: 2, c: 3 } [ 1, 2, 3 ] 0
done
```

**Important features of the later editions:**

| Edition | Features |
| --- | --- |
| ES2020 | Optional chaining `?.`, nullish coalescing `??`, `BigInt`, `Promise.allSettled`, `globalThis`, dynamic `import()` |
| ES2022 | Class fields and `#private` members, top-level `await`, `Array.prototype.at`, `Object.hasOwn`, `Error` `cause` |
| ES2023 | `toSorted`, `toReversed`, `toSpliced`, `with`, `findLast`, `findLastIndex` |

**Interview tip:** when asked "which ES6 features have you used?", name the ones you use every day and say what problem each solves — for example, "`const` and `let` for block scope, arrow functions for callbacks, destructuring for props and state, modules to split code, and promises with `async`/`await` for API calls".

### Template Literals and Tagged Templates {#template-literals-and-tagged-templates}

**Template literals** are strings written with backticks (`` ` ``) that can contain embedded expressions (`${expression}`) and span several lines; **a tagged template** is a template literal preceded by a function name, which receives the string parts and the values separately so that it can build the result in a custom way.

```js tab
const user = { name: "Nadia", balance: 1500.5 };
const multi = `Name: ${user.name}
Balance: ${user.balance.toFixed(2)}`; // multi-line, expressions
console.log(multi);
// a tagged template
function currency(strings, ...values) {
  return strings.reduce(
    (out, str, i) =>
      out +
      str +
      (i < values.length
        ? `৳${Number(values[i]).toLocaleString("en-US")}`
        : ""),
    "",
  );
}
console.log(currency`Total: ${120000} (VAT ${18000})`);
console.log(String.raw`C:\new\folder`);
```

```text tab=Output
Name: Nadia
Balance: 1500.50
Total: ৳120,000 (VAT ৳18,000)
C:\new\folder
```

1. **Template literals** replace string concatenation: `` `Hello ${name}` `` instead of `"Hello " + name`.
2. **The tag function** receives `strings` (the fixed parts: `"Total: "`, `" (VAT "`, `")"`) and `values` (`120000`, `18000`).
3. **Real uses of tags:** `String.raw` (no escape processing, useful for Windows paths and regular expressions), styled-components (`` styled.button`color: red;` ``), GraphQL queries (`` gql`…` ``), SQL libraries that escape values safely, and translation.

## Interview Questions {#interview-questions}

#### What is ES6? What are its major features?

**ES6 (ECMAScript 2015)** is the 2015 edition of the JavaScript standard and the biggest update in the language's history; it added `let` and `const`, arrow functions, classes, template literals, destructuring, default, rest and spread parameters, modules, promises, `Map` and `Set`, symbols, iterators and generators. Since then a smaller edition has been published every year (ES2016, ES2017, …).

Explained above: [ES6 and Its Major Features](#es6-and-its-major-features)

#### What are template literals and tagged templates?

**Template literals** are strings written with backticks (`` ` ``) that can contain embedded expressions (`${expression}`) and span several lines; **a tagged template** is a template literal preceded by a function name, which receives the string parts and the values separately so that it can build the result in a custom way.

Explained above: [Template Literals and Tagged Templates](#template-literals-and-tagged-templates)

## References {#references}

- [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — MDN Web Docs (export, import, default exports, dynamic import, top-level await), accessed 2026-11-23
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) — MDN Web Docs (tagged templates, `String.raw`), accessed 2026-11-23
- [Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol) — MDN Web Docs, accessed 2026-11-23
- [Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators) — MDN Web Docs, accessed 2026-11-23
- [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) — MDN Web Docs, accessed 2026-11-23
- [ECMAScript Language Specification](https://tc39.es/ecma262/) — Ecma International TC39, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
