---
description: JavaScript notes on Symbols, Iterators and Generators: for...in vs for...of, Symbols, Iterators, Generators.
updated: 2026-11-24
layout: concepts
---

### for...in vs for...of {#for-in-vs-for-of}

**`for...in`** loops over the **enumerable property keys** of an object (as strings), including inherited ones, while **`for...of`** loops over the **values** of an **iterable** — arrays, strings, `Map`, `Set` and generators. Use `for...of` for arrays and `for...in` (or `Object.entries`) for plain objects.

```js tab
const arr = ["a", "b"];
arr.extra = "x";
for (const i in arr) console.log("in:", i); // keys (strings), including the extra property
for (const v of arr) console.log("of:", v); // values
const user = { name: "Rahim", age: 28 };
for (const k in user) console.log("in:", k);
try {
  for (const v of user) console.log(v);
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
for (const [k, v] of Object.entries(user)) console.log("entries:", k, v);
for (const ch of "hi") console.log("string:", ch);
```

```text tab=Output
in: 0
in: 1
in: extra
of: a
of: b
in: name
in: age
TypeError: user is not iterable
entries: name Rahim
entries: age 28
string: h
string: i
```

| Basis | `for...in` | `for...of` |
| --- | --- | --- |
| Loops over | `for...in` loops over property keys. | `for...of` loops over values. |
| Works on | `for...in` works on any object. | `for...of` works only on iterables; a plain object throws a `TypeError`. |

### Symbols {#symbols}

**A symbol** (ES2015) is a primitive value that is guaranteed to be **unique**, created with `Symbol("description")`; symbols are used as object keys that cannot clash with any other key, and the language uses built-in "well-known" symbols such as `Symbol.iterator` to let objects customise its behaviour.

```js tab
const id = Symbol("id");
const user = { name: "Rahim", [id]: 123 }; // a symbol-keyed property
console.log(user[id], Object.keys(user), JSON.stringify(user));
console.log(
  Symbol("id") === Symbol("id"),
  Symbol.for("app") === Symbol.for("app"),
);
console.log(typeof id, id.description);
```

```text tab=Output
123 [ 'name' ] {"name":"Rahim"}
false true
symbol id
```

**Use cases:**

1. **Unique property keys** that cannot be overwritten by accident, for example when adding metadata to objects from another library.
2. **Hidden-ish properties:** symbol keys are skipped by `Object.keys`, `for...in` and `JSON.stringify` (they are not private, though: `Object.getOwnPropertySymbols` finds them).
3. **Well-known symbols:** `Symbol.iterator` (make an object iterable), `Symbol.asyncIterator`, `Symbol.toPrimitive`.

### Iterators {#iterators}

**An iterator** is an object with a `next()` method that returns `{ value, done }` each time it is called; an object is **iterable** when it has a `[Symbol.iterator]()` method that returns an iterator, and iterables can be used with `for...of`, the spread syntax, destructuring and `Array.from`.

```js tab
const range = {
  from: 1,
  to: 4,
  // makes the object iterable
  [Symbol.iterator]() {
    let current = this.from,
      last = this.to;
    return {
      next: () =>
        current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true },
    };
  },
};
console.log([...range]);
for (const n of range) if (n % 2 === 0) console.log("even", n);
const it = [10, 20][Symbol.iterator]();
console.log(it.next(), it.next(), it.next());
```

```text tab=Output
[ 1, 2, 3, 4 ]
even 2
even 4
{ value: 10, done: false } { value: 20, done: false } { value: undefined, done: true }
```

Built-in iterables are `Array`, `String`, `Map`, `Set`, `arguments`, `NodeList` and typed arrays; plain objects are **not** iterable. Generators (below) are the easiest way to create iterators.

### Generators {#generators}

**A generator** is a special function, declared with `function*`, that can **pause** its execution at each `yield` and resume later; calling it does not run its body but returns a generator object (an iterator), and each call to `next()` runs the function until the next `yield`, returning `{ value, done }`.

```js tab
function* idGenerator(prefix) {
  let i = 1;
  while (true) yield `${prefix}-${i++}`; // pauses here and returns a value
}
const ids = idGenerator("ORD");
console.log(ids.next().value, ids.next().value, ids.next().value);

function* steps() {
  const answer = yield "What is your name?"; // receives the value passed to next()
  yield `Hello, ${answer}`;
  return "finished";
}
const g = steps();
console.log(g.next().value);
console.log(g.next("Nadia").value);
console.log(g.next(), g.next());

function* range(a, b) {
  for (let i = a; i <= b; i++) yield i;
}
console.log([...range(1, 5)]);
```

```text tab=Output
ORD-1 ORD-2 ORD-3
What is your name?
Hello, Nadia
{ value: 'finished', done: true } { value: undefined, done: true }
[ 1, 2, 3, 4, 5 ]
```

1. **Lazy, infinite sequences:** `idGenerator` never ends, but values are produced only when requested.
2. **Two-way communication:** the value passed to `next(value)` becomes the result of the `yield` expression.
3. `return` ends the generator with `done: true`; after that, `next()` always returns `{ value: undefined, done: true }`.

## Interview Questions {#interview-questions}

#### What is the difference between for...in and for...of?

**`for...in`** loops over the **enumerable property keys** of an object (as strings), including inherited ones, while **`for...of`** loops over the **values** of an **iterable** — arrays, strings, `Map`, `Set` and generators. Use `for...of` for arrays and `for...in` (or `Object.entries`) for plain objects.

Explained above: [for...in vs for...of](#for-in-vs-for-of)

#### What are symbols?

**A symbol** (ES2015) is a primitive value that is guaranteed to be **unique**, created with `Symbol("description")`; symbols are used as object keys that cannot clash with any other key, and the language uses built-in "well-known" symbols such as `Symbol.iterator` to let objects customise its behaviour.

Explained above: [Symbols](#symbols)

#### What are iterators?

**An iterator** is an object with a `next()` method that returns `{ value, done }` each time it is called; an object is **iterable** when it has a `[Symbol.iterator]()` method that returns an iterator, and iterables can be used with `for...of`, the spread syntax, destructuring and `Array.from`.

Explained above: [Iterators](#iterators)

#### What are generators, and how do they work?

**A generator** is a special function, declared with `function*`, that can **pause** its execution at each `yield` and resume later; calling it does not run its body but returns a generator object (an iterator), and each call to `next()` runs the function until the next `yield`, returning `{ value, done }`.

Explained above: [Generators](#generators)

## References {#references}

- [for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) and [for...in](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) — MDN Web Docs, accessed 2026-11-23
- [Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol) — MDN Web Docs, accessed 2026-11-23
- [Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators) — MDN Web Docs, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
