---
description: JavaScript notes on Parameters, Rest and Spread: Default Parameters, Rest Parameters, Spread Syntax, Rest vs Spread.
updated: 2026-11-24
layout: concepts
---

### Default Parameters {#default-parameters}

**Default parameters** (ES2015) let a function parameter have a default value, written as `function f(x = 10)`, which is used when the argument is missing or is `undefined`.

```js tab
function greet(name = "guest", greeting = `Hello`) {
  return `${greeting}, ${name}`;
}
console.log(greet(), greet(undefined), greet(""), greet(null));

// a NEW array is created on every call
function addItem(item, list = []) {
  list.push(item);
  return list;
}
console.log(addItem("a"), addItem("b"));

// can use earlier parameters
function area(width, height = width) {
  return width * height;
}
console.log(area(5), area(5, 2));

function connect({ host = "localhost", port = 5432 } = {}) {
  return `${host}:${port}`;
}
console.log(connect(), connect({ port: 3306 }));
```

```text tab=Output
Hello, guest Hello, guest Hello,  Hello, null
[ 'a' ] [ 'b' ]
25 10
localhost:5432 localhost:3306
```

1. The default is used only for `undefined`; `""` and `null` are real values, so they are kept.
2. The default expression is evaluated **on every call**, so `list = []` gives a fresh array each time (unlike Python, where a default list is shared between calls).
3. A default can use **earlier** parameters (`height = width`).
4. With **destructured** parameters, add `= {}` so that calling with no argument does not throw.

### Rest Parameters {#rest-parameters}

**A rest parameter** (`...name`) collects all remaining arguments of a function call into a real array; it must be the **last** parameter, and there can be only one. The same `...` syntax in destructuring collects the remaining elements or properties.

```js tab
function logAll(first, ...others) {
  console.log(first, others);
}
logAll("a", "b", "c");
logAll("only");
const { id, ...rest } = { id: 1, name: "Rahim", role: "admin" };
console.log(id, rest);
const [head, ...tail] = [10, 20, 30];
console.log(head, tail);
```

```text tab=Output
a [ 'b', 'c' ]
only []
1 { name: 'Rahim', role: 'admin' }
10 [ 20, 30 ]
```

### Spread Syntax {#spread-syntax}

**The spread syntax** (`...value`) expands an iterable (an array, a string, a `Set`) into individual elements, or an object into its key–value pairs; it is used to pass array items as separate arguments and to copy or merge arrays and objects.

```js tab
const nums = [5, 1, 9];
console.log(Math.max(...nums)); // array -> separate arguments
const merged = [...nums, 10, ...[20, 30]]; // combine arrays
console.log(merged);
console.log([..."hello"]); // string -> characters
const base = { theme: "light", lang: "en" };
const settings = { ...base, theme: "dark" }; // copy and override (the later key wins)
console.log(settings, base);
const user = { name: "Rahim", address: { city: "Dhaka" } };
const copy = { ...user }; // shallow copy
copy.address.city = "Sylhet";
console.log(user.address.city);
console.log({ ..."hi" }, [...new Set([1, 1, 2])]);
```

```text tab=Output
9
[ 5, 1, 9, 10, 20, 30 ]
[ 'h', 'e', 'l', 'l', 'o' ]
{ theme: 'dark', lang: 'en' } { theme: 'light', lang: 'en' }
Sylhet
{ '0': 'h', '1': 'i' } [ 1, 2 ]
```

**Uses:** copying arrays and objects without changing the original (important for React and Redux state), merging objects with overrides, converting a `Set` or string to an array, and passing an array to a function that expects separate arguments.

**Pitfall:** spread makes a **shallow** copy: nested objects are still shared, which is why changing `copy.address.city` also changed `user`. Use `structuredClone()` for a deep copy (see [Shallow Copy vs Deep Copy](/software-engineering/javascript/references-copying-and-comparison#shallow-copy-vs-deep-copy)).

### Rest vs Spread {#rest-vs-spread}

**Rest and spread use the same `...` syntax but do opposite jobs:** **rest** *collects* several values into one array or object (in function parameters and destructuring), while **spread** *expands* one array, string or object into several values (in function calls and array or object literals).

**Memory trick:** if `...` is where values are *received* (parameters, the left side of `=`), it is rest; if it is where values are *given* (arguments, the right side), it is spread.

## Interview Questions {#interview-questions}

#### What are default parameters?

**Default parameters** (ES2015) let a function parameter have a default value, written as `function f(x = 10)`, which is used when the argument is missing or is `undefined`.

Explained above: [Default Parameters](#default-parameters)

#### What is a rest parameter?

**A rest parameter** (`...name`) collects all remaining arguments of a function call into a real array; it must be the **last** parameter, and there can be only one. The same `...` syntax in destructuring collects the remaining elements or properties.

Explained above: [Rest Parameters](#rest-parameters)

#### What is the spread operator?

**The spread syntax** (`...value`) expands an iterable (an array, a string, a `Set`) into individual elements, or an object into its key–value pairs; it is used to pass array items as separate arguments and to copy or merge arrays and objects.

Explained above: [Spread Syntax](#spread-syntax)

#### What is the difference between rest and spread?

**Rest and spread use the same `...` syntax but do opposite jobs:** **rest** *collects* several values into one array or object (in function parameters and destructuring), while **spread** *expands* one array, string or object into several values (in function calls and array or object literals).

Explained above: [Rest vs Spread](#rest-vs-spread)

## References {#references}

- [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — MDN Web Docs (declarations, expressions, recursion, closures), accessed 2026-11-23
- [The arguments object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments) — MDN Web Docs, accessed 2026-11-23
- [Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters) and [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters) — MDN Web Docs, accessed 2026-11-23
- [Spread syntax (...)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
