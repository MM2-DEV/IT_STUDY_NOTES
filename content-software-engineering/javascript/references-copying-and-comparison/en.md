---
description: JavaScript notes on References, Copying and Comparison: Pass-by-Value and References, Shallow Copy vs Deep Copy, Merging Objects, Comparing Objects and Arrays.
updated: 2026-11-24
layout: concepts
---

### Pass-by-Value and References {#pass-by-value-and-references}

**JavaScript is always pass-by-value,** but when the value is an object, the value that is copied is a **reference** to the object; so a function can change the object's properties (both variables point to the same object), but it cannot replace the caller's object by assigning a new one to the parameter.

```js tab
function changePrimitive(n) {
  n = 100;
}
function changeProperty(obj) {
  obj.name = "changed";
}
function replaceObject(obj) {
  obj = { name: "new object" };
}
let num = 1;
const user = { name: "original" };
changePrimitive(num);
changeProperty(user);
console.log(num, user.name);
replaceObject(user);
console.log(user.name);
```

```text tab=Output
1 changed
changed
```

1. `changePrimitive` receives a copy of `1`; changing the copy does not affect `num`.
2. `changeProperty` receives a copy of the reference, which points to the **same** object, so the change is visible outside.
3. `replaceObject` makes its local parameter point to a new object; the caller's `user` still points to the old one.

This model is sometimes called **"pass by sharing"**. In an interview, say: *"pass-by-value, where the value of an object variable is a reference."*

### Shallow Copy vs Deep Copy {#shallow-copy-vs-deep-copy}

**A shallow copy** creates a new top-level object but copies nested objects by reference, so the copy and the original share their nested objects; **a deep copy** copies every level, so the copy is completely independent. Use spread or `Object.assign` for a shallow copy, and `structuredClone()` for a deep copy.

```js tab
const original = {
  name: "Rahim",
  address: { city: "Dhaka" },
  tags: ["a"],
  joined: new Date("2026-01-15"),
};

const shallow = { ...original }; // or Object.assign({}, original)
shallow.name = "Karim";
shallow.address.city = "Sylhet"; // a shared nested object!
console.log(original.name, original.address.city);

const viaJson = JSON.parse(JSON.stringify(original)); // deep, but loses types
console.log(typeof viaJson.joined);

const deep = structuredClone(original); // a deep copy that keeps Date, Map and Set
deep.address.city = "Khulna";
deep.tags.push("b");
console.log(original.address.city, original.tags, deep.joined instanceof Date);
```

```text tab=Output
Rahim Sylhet
string
Sylhet [ 'a' ] true
```

| Method | Copy depth | Limitations |
| --- | --- | --- |
| Spread `{ ...obj }` / `[...arr]` | Spread makes a shallow copy. | Spread shares nested objects with the original. |
| `Object.assign({}, obj)` | `Object.assign` makes a shallow copy. | `Object.assign` shares nested objects and runs setters on the target. |
| `JSON.parse(JSON.stringify(obj))` | The JSON method makes a deep copy. | The JSON method loses functions, `undefined`, `Date` (becomes a string), `Map`, `Set` and fails on circular references. |
| `structuredClone(obj)` | `structuredClone` makes a deep copy. | `structuredClone` cannot copy functions, DOM nodes or class prototypes (class instances become plain objects). |

`structuredClone()` is built into all modern browsers and Node.js 17+, and it handles `Date`, `Map`, `Set`, typed arrays and circular references.

**Why it matters in React and Redux:** state must be updated **immutably** — create new objects for every level you change (`{ ...state, user: { ...state.user, name } }`); a shallow copy that changes a shared nested object causes bugs where the UI does not update.

### Merging Objects {#merging-objects}

**Merge objects with the spread syntax `{ ...a, ...b }` or with `Object.assign(target, ...sources)`; when the same key appears in both, the later object wins. Both merges are shallow, so nested objects are replaced, not merged.**

```js tab
const defaults = { theme: "light", lang: "en", layout: { sidebar: true } };
const userPrefs = { theme: "dark", layout: { compact: true } };
console.log({ ...defaults, ...userPrefs }); // later keys win, shallow
const target = { a: 1 };
const result = Object.assign(target, { b: 2 }); // changes target
console.log(result === target, target);
```

```text tab=Output
{ theme: 'dark', lang: 'en', layout: { compact: true } }
true { a: 1, b: 2 }
```

| Basis | Spread `{ ...a, ...b }` | `Object.assign(target, a, b)` |
| --- | --- | --- |
| Result | Spread always creates a new object. | `Object.assign` changes and returns the target object. |

`layout.sidebar` was lost, because the whole `layout` object was replaced. To merge nested objects, write a recursive **deep merge** (or use a library).

### Comparing Objects and Arrays {#comparing-objects-and-arrays}

**Objects and arrays are compared by reference, so two separate arrays with the same content are never equal with `==` or `===`; only two variables that point to the same object are equal.**

```js tab
console.log([1, 2] === [1, 2], [1, 2] == [1, 2]);
const a = [1, 2];
const b = a;
console.log(a === b);
let person = { name: "Lydia" };
const members = [person];
person = null; // only the variable is changed; the array still holds the object
console.log(members);
const sameContent = (x, y) => JSON.stringify(x) === JSON.stringify(y);
console.log(sameContent([1, 2], [1, 2]));
```

```text tab=Output
false false
true
[ { name: 'Lydia' } ]
true
```

Setting `person` to `null` only changes what the variable points to; the array still holds a reference to the object, so the object is not deleted. Comparing with `JSON.stringify` works for simple data, but it depends on key order; a proper deep-equal function compares each key recursively.

## Interview Questions {#interview-questions}

#### Is JavaScript pass-by-value or pass-by-reference?

**JavaScript is always pass-by-value,** but when the value is an object, the value that is copied is a **reference** to the object; so a function can change the object's properties (both variables point to the same object), but it cannot replace the caller's object by assigning a new one to the parameter.

Explained above: [Pass-by-Value and References](#pass-by-value-and-references)

#### What is the difference between a shallow copy and a deep copy? How do you clone an object?

**A shallow copy** creates a new top-level object but copies nested objects by reference, so the copy and the original share their nested objects; **a deep copy** copies every level, so the copy is completely independent. Use spread or `Object.assign` for a shallow copy, and `structuredClone()` for a deep copy.

Explained above: [Shallow Copy vs Deep Copy](#shallow-copy-vs-deep-copy)

#### How do you merge two objects?

**Merge objects with the spread syntax `{ ...a, ...b }` or with `Object.assign(target, ...sources)`; when the same key appears in both, the later object wins. Both merges are shallow, so nested objects are replaced, not merged.**

Explained above: [Merging Objects](#merging-objects)

#### What is the output when arrays or objects with the same content are compared?

**Objects and arrays are compared by reference, so two separate arrays with the same content are never equal with `==` or `===`; only two variables that point to the same object are equal.**

Explained above: [Comparing Objects and Arrays](#comparing-objects-and-arrays)

## References {#references}

- [Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — MDN Web Docs, accessed 2026-11-23
- [JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) — MDN Web Docs, accessed 2026-11-23
- [structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone) and [Deep copy](https://developer.mozilla.org/en-US/docs/Glossary/Deep_copy) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
