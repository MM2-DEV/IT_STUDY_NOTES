---
description: JavaScript notes on Set, Map, WeakSet and WeakMap: Set and Map, Map vs Plain Object, WeakMap and WeakSet.
updated: 2026-11-24
layout: concepts
---

### Set and Map {#set-and-map}

**A `Set`** is a collection of **unique** values (each value appears only once), and **a `Map`** is a collection of **key–value pairs** in which keys can be of **any type** (including objects) and the insertion order is kept; both have a `size` property and fast `has`, `add`/`set`, `get` and `delete` operations.

```js tab
const tags = new Set(["js", "react", "js"]);
tags.add("node");
console.log(tags.size, tags.has("react"), [...tags]);
const a = new Set([1, 2, 3]),
  b = new Set([2, 3, 4]);
console.log(
  [...a].filter((x) => b.has(x)),
  [...new Set([...a, ...b])],
);

const visits = new Map();
const user = { id: 1 };
visits.set(user, 3).set("guest", 1); // any type of key, even objects
console.log(visits.get(user), visits.size, [...visits.keys()]);
for (const [key, value] of visits) console.log(typeof key, value);
```

```text tab=Output
3 true [ 'js', 'react', 'node' ]
[ 2, 3 ] [ 1, 2, 3, 4 ]
3 2 [ { id: 1 }, 'guest' ]
object 3
string 1
```

**Uses:** `Set` for removing duplicates, fast membership checks (`has` is O(1), much faster than `array.includes` on large arrays), and set operations (intersection, union). `Map` for caches, counting, lookups by ID and any dictionary whose keys are not simple strings.

### Map vs Plain Object {#map-vs-plain-object}

**Both store key–value pairs, but a `Map` accepts keys of any type, keeps insertion order for all keys, has a `size` property, is directly iterable and has no inherited keys; a plain object converts keys to strings (or symbols), inherits properties from `Object.prototype` and is better for fixed, structured data such as a record or JSON.**

```js tab
const obj = {};
obj[1] = "number key";
obj[true] = "boolean key";
console.log(Object.keys(obj)); // keys became strings
const map = new Map([
  [1, "number key"],
  [true, "boolean key"],
]);
console.log([...map.keys()], map.get(1), map.get("1"));
console.log("toString" in {}, new Map().has("toString")); // no inherited keys in a Map
```

```text tab=Output
[ '1', 'true' ]
[ 1, true ] number key undefined
true false
```

| Basis | `Map` | Plain object |
| --- | --- | --- |
| Key types | A `Map` accepts any type of key, including objects and functions. | An object's keys are strings or symbols; other keys are converted to strings. |
| Order | A `Map` keeps the insertion order of all keys. | An object puts integer-like keys first, then string keys in insertion order. |
| Size | A `Map` has a `size` property. | An object needs `Object.keys(obj).length`. |
| Performance | A `Map` is optimised for frequent additions and deletions. | An object is optimised for a fixed set of properties. |

### WeakMap and WeakSet {#weakmap-and-weakset}

**`WeakMap`** and **`WeakSet`** are versions of `Map` and `Set` whose keys (or values) must be **objects** and are held **weakly**: if nothing else references a key object, it can be garbage-collected and its entry disappears automatically; because of this, they cannot be iterated and have no `size`.

```js tab
const cache = new WeakMap();
function getMetadata(element) {
  if (!cache.has(element)) cache.set(element, { computedAt: "now" }); // keyed by the object
  return cache.get(element);
}
let el = { tag: "div" };
console.log(getMetadata(el));
el = null; // the WeakMap does not keep the object alive: it can be garbage-collected
const seen = new WeakSet();
const obj = {};
seen.add(obj);
console.log(seen.has(obj));
try {
  new WeakMap().set("key", 1);
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
console.log(typeof new WeakMap().size, typeof new WeakMap().forEach);
```

```text tab=Output
{ computedAt: 'now' }
true
TypeError: Invalid value used as weak map key
undefined undefined
```

| Basis | `Map` / `Set` | `WeakMap` / `WeakSet` |
| --- | --- | --- |
| Keys | `Map` and `Set` accept any values as keys. | `WeakMap` keys and `WeakSet` values must be objects (or non-registered symbols). |
| Garbage collection | A `Map` keeps its keys alive, which can cause memory leaks. | A `WeakMap` lets keys be garbage-collected when nothing else uses them. |
| Iteration and `size` | `Map` and `Set` can be iterated and have `size`. | `WeakMap` and `WeakSet` cannot be iterated and have no `size`. |

**Uses:** caching data computed for an object (such as a DOM element) without causing memory leaks, storing private data for class instances, and tracking objects already visited (for example, to detect circular references in a deep clone).

## Interview Questions {#interview-questions}

#### What are Set and Map?

**A `Set`** is a collection of **unique** values (each value appears only once), and **a `Map`** is a collection of **key–value pairs** in which keys can be of **any type** (including objects) and the insertion order is kept; both have a `size` property and fast `has`, `add`/`set`, `get` and `delete` operations.

Explained above: [Set and Map](#set-and-map)

#### What is the difference between a Map and a plain object?

**Both store key–value pairs, but a `Map` accepts keys of any type, keeps insertion order for all keys, has a `size` property, is directly iterable and has no inherited keys; a plain object converts keys to strings (or symbols), inherits properties from `Object.prototype` and is better for fixed, structured data such as a record or JSON.**

Explained above: [Map vs Plain Object](#map-vs-plain-object)

#### What are WeakMap and WeakSet?

**`WeakMap`** and **`WeakSet`** are versions of `Map` and `Set` whose keys (or values) must be **objects** and are held **weakly**: if nothing else references a key object, it can be garbage-collected and its entry disappears automatically; because of this, they cannot be iterated and have no `size`.

Explained above: [WeakMap and WeakSet](#weakmap-and-weakset)

## References {#references}

- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) (Objects vs Maps) and [WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) — MDN Web Docs, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
