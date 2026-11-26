---
description: JavaScript notes on Array Problems: Largest Number in an Array, Second-Largest Number, Removing and Finding Duplicates, Flatten a Nested Array, Group Objects by a Property, Array Intersection and Binary Search.
updated: 2026-11-24
layout: concepts
---

### Largest Number in an Array {#largest-number-in-an-array}

**Keep the first element as the current maximum and loop through the array, replacing the maximum whenever a larger element is found; handle the empty array separately.**

```js tab
function largest(arr) {
  if (arr.length === 0) return undefined;
  let max = arr[0];
  for (const n of arr) if (n > max) max = n;
  return max;
}
console.log(
  largest([3, 41, 7, 19]),
  Math.max(...[3, 41, 7, 19]),
  largest([-5, -2, -9]),
  largest([]),
);
```

```text tab=Output
41 41 -2 undefined
```

**Complexity:** O(n) time, O(1) space. Starting from `0` instead of `arr[0]` is a common bug: it gives the wrong answer for all-negative arrays. `Math.max(...arr)` is fine for normal arrays but can throw a `RangeError` for very large arrays (too many arguments), and returns `-Infinity` for an empty array.

### Second-Largest Number {#second-largest-number}

**Track the largest and second-largest values in a single pass: when a number is larger than the largest, the old largest becomes the second; when it is between the two (and not equal to the largest), it becomes the new second.**

```js tab
function secondLargest(arr) {
  let first = -Infinity,
    second = -Infinity;
  for (const n of arr) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n < first) second = n; // skip duplicates of the largest
  }
  return second === -Infinity ? null : second;
}
console.log(
  secondLargest([10, 5, 20, 20, 8]),
  secondLargest([7, 7, 7]),
  secondLargest([1, 2]),
);
```

```text tab=Output
10 null 1
```

**Complexity:** O(n) time, O(1) space. Sorting and taking `arr[arr.length - 2]` is O(n log n) and **wrong with duplicates** (`[10, 20, 20]` would return 20).

### Removing and Finding Duplicates {#removing-and-finding-duplicates}

**Use a `Set`: `[...new Set(arr)]` keeps each value once; to find the duplicates, loop once with a `seen` set and add a value to a `duplicates` set when it has been seen before.**

```js tab
const unique = (arr) => [...new Set(arr)];
function findDuplicates(arr) {
  const seen = new Set(),
    dupes = new Set();
  for (const x of arr) (seen.has(x) ? dupes : seen).add(x);
  return [...dupes];
}
console.log(unique([1, 2, 2, 3, 1]), findDuplicates([1, 2, 2, 3, 1, 4, 1]));
```

```text tab=Output
[ 1, 2, 3 ] [ 2, 1 ]
```

**Complexity:** O(n) time and space. The `filter((x, i) => arr.indexOf(x) !== i)` version is O(n²). For arrays of objects, deduplicate by a key (see [Removing Duplicates](/software-engineering/javascript/array-methods#removing-duplicates)).

### Flatten a Nested Array {#flatten-a-nested-array}

**Use the built-in `arr.flat(Infinity)`; to implement it yourself, loop through the array and, when an item is itself an array, flatten it recursively and add its items, otherwise add the item.**

```js tab
const nested = [1, [2, [3, [4, [5]]]], 6];
console.log(nested.flat(Infinity));
function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item)); // recurse into sub-arrays
    } else {
      result.push(item);
    }
  }
  return result;
}
function flattenIterative(arr) {
  const stack = [...arr],
    result = [];
  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      stack.push(...item);
    } else {
      result.push(item);
    }
  }
  return result.reverse();
}
console.log(flatten(nested), flattenIterative(nested));
```

```text tab=Output
[ 1, 2, 3, 4, 5, 6 ]
[ 1, 2, 3, 4, 5, 6 ] [ 1, 2, 3, 4, 5, 6 ]
```

**Complexity:** O(n) time, where n is the total number of elements. The **iterative** version uses an explicit stack, so it cannot overflow the call stack on very deeply nested input. **Follow-up:** "flatten to a given depth" — pass a `depth` argument and recurse only while `depth > 0`.

### Group Objects by a Property {#group-objects-by-a-property}

**Loop through the array with `reduce`, compute the group key for each item, create an empty array for a new key, and push the item into its group; since ES2024 `Object.groupBy` does this directly.**

```js tab
const orders = [
  { id: 1, status: "paid" },
  { id: 2, status: "pending" },
  { id: 3, status: "paid" },
];
function groupBy(arr, keyFn) {
  return arr.reduce((groups, item) => {
    const key = typeof keyFn === "function" ? keyFn(item) : item[keyFn];
    (groups[key] ??= []).push(item);
    return groups;
  }, {});
}
console.log(groupBy(orders, "status"));
console.log(Object.groupBy(orders, (o) => o.status).pending); // built in since ES2024
```

```text tab=Output
{
  paid: [ { id: 1, status: 'paid' }, { id: 3, status: 'paid' } ],
  pending: [ { id: 2, status: 'pending' } ]
}
[ { id: 2, status: 'pending' } ]
```

**Complexity:** O(n) time and space. Accepting either a property name or a function makes the helper reusable (group by month, by price range …).

### Array Intersection and Binary Search {#array-intersection-and-binary-search}

**For the intersection, put one array into a `Set` and keep the elements of the other array that the set contains (removing duplicates); for binary search on a sorted array, repeatedly compare the target with the middle element and discard the half that cannot contain it.**

```js tab
function intersection(a, b) {
  const setB = new Set(b);
  return [...new Set(a.filter((x) => setB.has(x)))];
}
console.log(intersection([1, 2, 2, 3, 4], [2, 4, 4, 6]));
function binarySearch(sorted, target) {
  let low = 0,
    high = sorted.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}
console.log(
  binarySearch([2, 5, 8, 12, 16, 23, 38], 23),
  binarySearch([2, 5, 8], 7),
);
```

```text tab=Output
[ 2, 4 ]
5 -1
```

**Complexity:** the intersection is O(n + m) time (a nested `includes` would be O(n × m)); binary search is O(log n) time and O(1) space, but only works on **sorted** data.

## Interview Questions {#interview-questions}

#### How do you find the largest number in an array?

**Keep the first element as the current maximum and loop through the array, replacing the maximum whenever a larger element is found; handle the empty array separately.**

Explained above: [Largest Number in an Array](#largest-number-in-an-array)

#### How do you find the second-largest number?

**Track the largest and second-largest values in a single pass: when a number is larger than the largest, the old largest becomes the second; when it is between the two (and not equal to the largest), it becomes the new second.**

Explained above: [Second-Largest Number](#second-largest-number)

#### How do you remove duplicates and find duplicate elements?

**Use a `Set`: `[...new Set(arr)]` keeps each value once; to find the duplicates, loop once with a `seen` set and add a value to a `duplicates` set when it has been seen before.**

Explained above: [Removing and Finding Duplicates](#removing-and-finding-duplicates)

#### How do you flatten a nested array?

**Use the built-in `arr.flat(Infinity)`; to implement it yourself, loop through the array and, when an item is itself an array, flatten it recursively and add its items, otherwise add the item.**

Explained above: [Flatten a Nested Array](#flatten-a-nested-array)

#### How do you group objects by a property?

**Loop through the array with `reduce`, compute the group key for each item, create an empty array for a new key, and push the item into its group; since ES2024 `Object.groupBy` does this directly.**

Explained above: [Group Objects by a Property](#group-objects-by-a-property)

#### How do you find the intersection of two arrays? How do you implement binary search?

**For the intersection, put one array into a `Set` and keep the elements of the other array that the set contains (removing duplicates); for binary search on a sorted array, repeatedly compare the target with the middle element and discard the half that cannot contain it.**

Explained above: [Array Intersection and Binary Search](#array-intersection-and-binary-search)

## References {#references}

- [Array.prototype.flat()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat), [Object.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy) and [Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit (coding problems), accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (coding exercises), accessed 2026-11-23
