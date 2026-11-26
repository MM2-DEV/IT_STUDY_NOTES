---
description: JavaScript notes on Array Methods: map(), filter() and reduce(), forEach() vs map(), find() vs filter(), some() and every(), slice() vs splice(), Mutating and Non-Mutating Array Methods, sort() and Compare Functions, Removing Duplicates, Checking for an Array.
updated: 2026-11-24
layout: concepts
---

### map(), filter() and reduce() {#map-filter-and-reduce}

**`map()`** transforms every element and returns a new array of the **same length**; **`filter()`** returns a new array with only the elements for which the callback returns `true`; **`reduce()`** combines all elements into a **single value** (a number, an object, an array) using an accumulator. None of them changes the original array.

```js tab
const orders = [
  { id: 1, amount: 500, paid: true },
  { id: 2, amount: 1200, paid: false },
  { id: 3, amount: 800, paid: true },
];
const amounts = orders.map((o) => o.amount); // transform each item
const paid = orders.filter((o) => o.paid); // keep matching items
const totalPaid = paid.reduce((sum, o) => sum + o.amount, 0); // combine into one value
console.log(
  amounts,
  paid.map((o) => o.id),
  totalPaid,
);
const byStatus = orders.reduce((groups, o) => {
  const key = o.paid ? "paid" : "unpaid";
  (groups[key] ??= []).push(o.id);
  return groups;
}, {});
console.log(byStatus);
console.log(orders.length);
```

```text tab=Output
[ 500, 1200, 800 ] [ 1, 3 ] 1300
{ paid: [ 1, 3 ], unpaid: [ 2 ] }
3
```

| Basis | `map()` | `filter()` | `reduce()` |
| --- | --- | --- | --- |
| Purpose | `map` transforms each element. | `filter` selects some elements. | `reduce` combines all elements into one result. |
| Returns | `map` returns a new array of the same length. | `filter` returns a new array of the same or a smaller length. | `reduce` returns a single value of any type. |

**`reduce` details:** the callback receives `(accumulator, currentValue, index, array)`, and the second argument of `reduce` is the **initial value**. Always pass an initial value: without it, `reduce` on an empty array throws a `TypeError`, and the first element is used as the start, which is wrong when building an object.

### forEach() vs map() {#foreach-vs-map}

**`forEach()`** runs a function for each element only for its side effects and always returns `undefined`; **`map()`** builds and returns a **new array** from the callback's return values. Use `map` when you need a result, and `forEach` (or `for...of`) when you only need to do something.

```js tab
const nums = [1, 2, 3];
const r1 = nums.forEach((n) => n * 2);
const r2 = nums.map((n) => n * 2);
console.log(r1, r2, nums);
for (const n of nums) {
  if (n === 2) break;
  console.log("for...of", n);
}
try {
  nums.forEach((n) => {
    if (n === 2) throw new Error("stop");
    console.log("forEach", n);
  });
} catch (e) {
  console.log("forEach can only be stopped by throwing:", e.message);
}
```

```text tab=Output
undefined [ 2, 4, 6 ] [ 1, 2, 3 ]
for...of 1
forEach 1
forEach can only be stopped by throwing: stop
```

**`forEach` vs a `for` loop:** `forEach` cannot be stopped with `break` or `continue`, and it does **not wait** for `async` callbacks (`arr.forEach(async …)` starts all of them and moves on). Use `for...of` when you need `break` or sequential `await`.

### find() vs filter() {#find-vs-filter}

**`find()`** returns the **first** element that matches (or `undefined` if none does) and stops searching there; **`filter()`** checks every element and returns an **array of all** matches (or an empty array).

```js tab
const users = [
  { id: 1, role: "admin" },
  { id: 2, role: "user" },
  { id: 3, role: "admin" },
];
console.log(users.find((u) => u.role === "admin"));
console.log(users.filter((u) => u.role === "admin"));
console.log(
  users.find((u) => u.role === "guest"),
  users.filter((u) => u.role === "guest"),
);
console.log(
  users.findIndex((u) => u.id === 3),
  users.findLast((u) => u.role === "admin").id,
);
```

```text tab=Output
{ id: 1, role: 'admin' }
[ { id: 1, role: 'admin' }, { id: 3, role: 'admin' } ]
undefined []
2 3
```

Related methods: `findIndex` returns the index (or `-1`), and `findLast` / `findLastIndex` (ES2023) search from the end.

### some() and every() {#some-and-every}

**`some()`** returns `true` if **at least one** element passes the test, and **`every()`** returns `true` only if **all** elements pass; both stop as soon as the answer is known.

```js tab
const marks = [72, 85, 40, 91];
console.log(
  marks.some((m) => m < 50),
  marks.every((m) => m >= 40),
  marks.every((m) => m >= 50),
);
console.log(
  [].some(() => true),
  [].every(() => false),
);
```

```text tab=Output
true true false
false true
```

**Edge case:** on an empty array, `some` is `false` and `every` is `true` (there is no element that fails). Typical uses: "is any item out of stock?" (`some`) and "are all form fields valid?" (`every`).

### slice() vs splice() {#slice-vs-splice}

**`slice(start, end)`** returns a **copy** of part of an array (from `start` up to, but not including, `end`) and does not change the original; **`splice(start, deleteCount, ...items)`** **changes the original array** by removing and/or inserting elements, and returns the removed elements.

```js tab
const letters = ["a", "b", "c", "d", "e"];
const part = letters.slice(1, 3); // a copy of index 1 to 2; the original is unchanged
console.log(part, letters);
console.log(letters.slice(-2));
const removed = letters.splice(1, 2, "X", "Y", "Z"); // remove 2 from index 1, insert 3
console.log(removed, letters);
const copy = letters.slice(); // a full shallow copy
console.log(copy === letters);
```

```text tab=Output
[ 'b', 'c' ] [ 'a', 'b', 'c', 'd', 'e' ]
[ 'd', 'e' ]
[ 'b', 'c' ] [ 'a', 'X', 'Y', 'Z', 'd', 'e' ]
false
```

**Memory trick:** s**p**lice **p**ermanently changes the array. In React state, use `slice` or the non-mutating `toSpliced()` instead of `splice`.

### Mutating and Non-Mutating Array Methods {#mutating-and-non-mutating-array-methods}

**The mutating array methods are `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill` and `copyWithin`;** ES2023 added non-mutating versions — `toSorted()`, `toReversed()`, `toSpliced()` and `with(index, value)` — that return a new array and leave the original unchanged.

```js tab
const prices = [300, 100, 200];
const sorted = prices.toSorted((a, b) => a - b); // ES2023: returns a new array
console.log(sorted, prices);
prices.sort((a, b) => a - b); // sorts in place
console.log(prices);
const nums = [1, 2, 3];
console.log(nums.toReversed(), nums.with(0, 99), nums);
```

```text tab=Output
[ 100, 200, 300 ] [ 300, 100, 200 ]
[ 100, 200, 300 ]
[ 3, 2, 1 ] [ 99, 2, 3 ] [ 1, 2, 3 ]
```

**Adding and removing at the ends:**

```js tab
const list = [2, 3];
list.push(4); // add to the end
list.unshift(1); // add to the start
console.log(list);
console.log(list.pop(), list.shift(), list); // remove from the end and from the start
```

```text tab=Output
[ 1, 2, 3, 4 ]
4 1 [ 2, 3 ]
```

`push` and `pop` are fast (O(1)); `shift` and `unshift` are slower (O(n)), because every other element must be re-indexed.

**Why it matters:** React and Redux compare state by reference, so mutating an array in state (for example `state.items.push(x)`) can leave the UI not updated. Create a new array instead: `[...items, x]`, `items.toSorted(…)`.

### sort() and Compare Functions {#sort-and-compare-functions}

**By default, `sort()` converts the elements to strings and sorts them in UTF-16 code-unit order, so numbers are sorted like text (`100` before `25`); to sort numbers or objects correctly, pass a compare function `(a, b) => …` that returns a negative number if `a` should come first, a positive number if `b` should come first, and `0` if they are equal.**

```js tab
console.log([10, 1, 5, 100, 25].sort()); // default: compared as strings
console.log([10, 1, 5, 100, 25].sort((a, b) => a - b)); // numbers ascending
console.log([10, 1, 5, 100, 25].sort((a, b) => b - a)); // descending
const people = [
  { name: "Karim", age: 31 },
  { name: "Afia", age: 25 },
  { name: "Rahim", age: 25 },
];
console.log(
  people
    .toSorted((a, b) => a.age - b.age || a.name.localeCompare(b.name))
    .map((p) => p.name),
);
console.log(
  ["b", "a", "C", "á"].sort(),
  ["b", "a", "C", "á"].sort((x, y) => x.localeCompare(y)),
);
```

```text tab=Output
[ 1, 10, 100, 25, 5 ]
[ 1, 5, 10, 25, 100 ]
[ 100, 25, 10, 5, 1 ]
[ 'Afia', 'Rahim', 'Karim' ]
[ 'C', 'a', 'b', 'á' ] [ 'a', 'á', 'b', 'C' ]
```

1. `a - b` sorts numbers ascending; `b - a` sorts descending.
2. **Several keys:** `a.age - b.age || a.name.localeCompare(b.name)` sorts by age, and by name when the ages are equal.
3. `sort()` **changes the original array** and returns it; use `toSorted()` for a new array.

### Removing Duplicates {#removing-duplicates}

**The simplest way is `[...new Set(array)]`:** a `Set` stores each value only once, and spreading it back gives an array of the unique values in their first-occurrence order. To remove duplicate **objects** by a key, use a `Map` keyed by that property.

```js tab
const ids = [3, 1, 3, 2, 1];
console.log([...new Set(ids)]); // O(n), keeps the first-occurrence order
console.log(ids.filter((v, i, arr) => arr.indexOf(v) === i)); // O(n²)
const users = [
  { id: 1, n: "A" },
  { id: 2, n: "B" },
  { id: 1, n: "A again" },
];
const unique = [...new Map(users.map((u) => [u.id, u])).values()]; // by a key: the last one wins
console.log(unique);
console.log(new Set("hello").size, [...new Set("hello")].join(""));
```

```text tab=Output
[ 3, 1, 2 ]
[ 3, 1, 2 ]
[ { id: 1, n: 'A again' }, { id: 2, n: 'B' } ]
4 helo
```

1. **`Set`** is O(n) and the best general answer.
2. **`filter` + `indexOf`** keeps an element only if this is its first index; it works but is O(n²), slow for large arrays.
3. **Objects:** `new Set` compares objects by reference, so two objects with the same content are both kept; deduplicate by a key with a `Map` (as above) or with `filter` and a `Set` of seen IDs (to keep the first one instead).

### Checking for an Array {#checking-for-an-array}

**Use `Array.isArray(value)`:** it returns `true` only for real arrays, while `typeof` returns `"object"` for arrays and `instanceof Array` can fail for arrays from another window or iframe.

```js tab
console.log(
  Array.isArray([]),
  Array.isArray({ length: 0 }),
  typeof [],
  [] instanceof Array,
);
const arrayLike = { 0: "a", 1: "b", length: 2 };
console.log(
  Array.from(arrayLike),
  Array.from({ length: 3 }, (_, i) => i * 2),
);
```

```text tab=Output
true false object true
[ 'a', 'b' ] [ 0, 2, 4 ]
```

**Array-like objects** (with indexes and `length` but no array methods, such as `arguments` or a `NodeList`) are converted to real arrays with `Array.from()` or the spread syntax. `Array.from({ length: n }, fn)` also creates and fills an array in one step.

## Interview Questions {#interview-questions}

#### What is the difference between map(), filter() and reduce()?

**`map()`** transforms every element and returns a new array of the **same length**; **`filter()`** returns a new array with only the elements for which the callback returns `true`; **`reduce()`** combines all elements into a **single value** (a number, an object, an array) using an accumulator. None of them changes the original array.

Explained above: [map(), filter() and reduce()](#map-filter-and-reduce)

#### What is the difference between forEach() and map()?

**`forEach()`** runs a function for each element only for its side effects and always returns `undefined`; **`map()`** builds and returns a **new array** from the callback's return values. Use `map` when you need a result, and `forEach` (or `for...of`) when you only need to do something.

Explained above: [forEach() vs map()](#foreach-vs-map)

#### What is the difference between find() and filter()?

**`find()`** returns the **first** element that matches (or `undefined` if none does) and stops searching there; **`filter()`** checks every element and returns an **array of all** matches (or an empty array).

Explained above: [find() vs filter()](#find-vs-filter)

#### What is the difference between some() and every()?

**`some()`** returns `true` if **at least one** element passes the test, and **`every()`** returns `true` only if **all** elements pass; both stop as soon as the answer is known.

Explained above: [some() and every()](#some-and-every)

#### What is the difference between slice() and splice()?

**`slice(start, end)`** returns a **copy** of part of an array (from `start` up to, but not including, `end`) and does not change the original; **`splice(start, deleteCount, ...items)`** **changes the original array** by removing and/or inserting elements, and returns the removed elements.

Explained above: [slice() vs splice()](#slice-vs-splice)

#### Which array methods mutate the array? How do you sort or reverse without mutating?

**The mutating array methods are `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill` and `copyWithin`;** ES2023 added non-mutating versions — `toSorted()`, `toReversed()`, `toSpliced()` and `with(index, value)` — that return a new array and leave the original unchanged.

Explained above: [Mutating and Non-Mutating Array Methods](#mutating-and-non-mutating-array-methods)

#### How does sort() work, and why do you need a compare function?

**By default, `sort()` converts the elements to strings and sorts them in UTF-16 code-unit order, so numbers are sorted like text (`100` before `25`); to sort numbers or objects correctly, pass a compare function `(a, b) => …` that returns a negative number if `a` should come first, a positive number if `b` should come first, and `0` if they are equal.**

Explained above: [sort() and Compare Functions](#sort-and-compare-functions)

#### How do you remove duplicate values from an array?

**The simplest way is `[...new Set(array)]`:** a `Set` stores each value only once, and spreading it back gives an array of the unique values in their first-occurrence order. To remove duplicate **objects** by a key, use a `Map` keyed by that property.

Explained above: [Removing Duplicates](#removing-duplicates)

#### How do you check whether a value is an array?

**Use `Array.isArray(value)`:** it returns `true` only for real arrays, while `typeof` returns `"object"` for arrays and `instanceof Array` can fail for arrays from another window or iframe.

Explained above: [Checking for an Array](#checking-for-an-array)

## References {#references}

- [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) — MDN Web Docs (copying and mutating methods), accessed 2026-11-23
- [Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce), [splice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) and [sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) — MDN Web Docs, accessed 2026-11-23
- [Array.prototype.toSorted()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
