---
description: JavaScript notes on JSON: JSON, JSON.stringify() and JSON.parse().
updated: 2026-11-24
layout: concepts
---

### JSON, JSON.stringify() and JSON.parse() {#json-json-stringify-and-json-parse}

**JSON (JavaScript Object Notation)** is a lightweight text format for storing and exchanging data, based on JavaScript object syntax; **`JSON.stringify()`** converts a JavaScript value into a JSON string, and **`JSON.parse()`** converts a JSON string back into a JavaScript value.

```js tab
const user = {
  name: "Rahim",
  age: 28,
  skills: ["JS", "React"],
  joined: new Date("2026-01-15"),
  active: undefined,
  greet() {},
};
const text = JSON.stringify(user);
console.log(text);
const back = JSON.parse(text);
console.log(typeof back.joined, back.skills[1]);
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));
console.log(JSON.stringify(user, ["name", "age"]));
try {
  JSON.parse("{name: 'Rahim'}");
} catch (e) {
  console.log(e.name);
}
```

```text tab=Output
{"name":"Rahim","age":28,"skills":["JS","React"],"joined":"2026-01-15T00:00:00.000Z"}
string React
{
  "a": 1,
  "b": [
    1,
    2
  ]
}
{"name":"Rahim","age":28}
SyntaxError
```

**JSON rules (stricter than JavaScript):**

1. Keys must be in **double quotes**; strings use double quotes only.
2. Values may be a string, number, boolean, `null`, an array or an object — no functions, `undefined`, `Date`, `Map` or comments.
3. No trailing commas.

**What `JSON.stringify` does with special values:**

1. Properties whose value is `undefined`, a function or a symbol are **left out** (`active` and `greet` above).
2. A `Date` becomes an ISO string, and `JSON.parse` does **not** turn it back into a `Date`.
3. `NaN` and `Infinity` become `null`.
4. A circular reference throws `TypeError: Converting circular structure to JSON`.

## Interview Questions {#interview-questions}

#### What is JSON? What do JSON.stringify() and JSON.parse() do?

**JSON (JavaScript Object Notation)** is a lightweight text format for storing and exchanging data, based on JavaScript object syntax; **`JSON.stringify()`** converts a JavaScript value into a JSON string, and **`JSON.parse()`** converts a JSON string back into a JavaScript value.

Explained above: [JSON, JSON.stringify() and JSON.parse()](#json-json-stringify-and-json-parse)

## References {#references}

- [JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
