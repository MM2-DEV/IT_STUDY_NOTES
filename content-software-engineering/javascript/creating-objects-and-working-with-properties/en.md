---
description: JavaScript notes on Creating Objects and Working with Properties: Ways to Create an Object, Accessing, Adding and Removing Properties, Object.keys(), Object.values() and Object.entries(), Objects as Property Keys, Getters and Setters.
updated: 2026-11-24
layout: concepts
---

### Ways to Create an Object {#ways-to-create-an-object}

**An object can be created with an object literal `{}`, `new Object()`, `Object.create(proto)`, a constructor function called with `new`, a `class`, or `Object.fromEntries()`;** the object literal is the most common, and `Object.create` is the way to choose the new object's prototype directly.

```js tab
const a = { name: "literal" }; // 1. object literal (most common)
// 2. Object constructor
const b = new Object();
b.name = "new Object";
const proto = {
  hello() {
    return `hello from ${this.name}`;
  },
};
// 3. Object.create with a prototype
const c = Object.create(proto);
c.name = "Object.create";
// 4. constructor function
function Person(name) {
  this.name = name;
}
const d = new Person("constructor");
// 5. class
class User {
  constructor(name) {
    this.name = name;
  }
}
const e = new User("class");
const f = Object.fromEntries([["name", "fromEntries"]]); // 6. from key-value pairs
console.log(a.name, b.name, c.hello(), d.name, e.name, f.name);
const bare = Object.create(null); // no prototype at all
console.log(typeof bare.toString, typeof {}.toString);
```

```text tab=Output
literal new Object hello from Object.create constructor class fromEntries
undefined function
```

| Way | When to use it |
| --- | --- |
| Object literal `{ }` | An object literal is used for single objects, configuration and data. |
| `Object.create(proto)` | `Object.create` is used to choose the prototype of the new object; `Object.create(null)` makes a "dictionary" with no inherited keys. |
| Constructor function with `new` | A constructor function is the pre-ES2015 way to create many similar objects. |
| `class` | A class is the modern way to create many similar objects with shared methods. |

### Accessing, Adding and Removing Properties {#accessing-adding-and-removing-properties}

**Properties are read with dot notation (`obj.name`) when the key is a valid fixed name, and with bracket notation (`obj[key]`) when the key is in a variable, contains special characters or is a number; `in` checks for a property including inherited ones, while `Object.hasOwn()` checks only the object's own properties.**

```js tab
const user = { name: "Rahim", "first-name": "Md", 42: "answer" };
const key = "name";
console.log(user.name, user[key], user["first-name"], user[42]);
const field = "role";
const withDynamic = { [field]: "admin", [`${field}Id`]: 7 }; // computed property names
console.log(withDynamic);
user.age = 28; // add
delete user["first-name"]; // remove
console.log(user);
console.log(
  "age" in user,
  Object.hasOwn(user, "age"),
  "toString" in user,
  Object.hasOwn(user, "toString"),
);
```

```text tab=Output
Rahim Rahim Md answer
{ role: 'admin', roleId: 7 }
{ '42': 'answer', name: 'Rahim', age: 28 }
true true true false
```

1. **Computed property names** (`{ [field]: value }`) create a key from a variable or expression.
2. `"toString" in user` is `true` because `toString` is inherited from `Object.prototype`; `Object.hasOwn(user, "toString")` is `false`.
3. `Object.hasOwn(obj, key)` (ES2022) is the modern replacement for `obj.hasOwnProperty(key)`, and it also works on objects created with `Object.create(null)`.
4. Checking `obj.key !== undefined` is not reliable, because a property can exist and hold `undefined`.

### Object.keys(), Object.values() and Object.entries() {#object-keys-object-values-and-object-entries}

**`Object.keys(obj)`** returns an array of the object's own enumerable property **names**, **`Object.values(obj)`** returns an array of their **values**, and **`Object.entries(obj)`** returns an array of **`[key, value]` pairs**; `Object.fromEntries()` turns such pairs back into an object.

```js tab
const scores = { math: 90, english: 75, science: 82 };
console.log(Object.keys(scores));
console.log(Object.values(scores));
console.log(Object.entries(scores));
for (const [subject, mark] of Object.entries(scores)) {
  console.log(`${subject}: ${mark}`);
}
const curved = Object.fromEntries(
  Object.entries(scores).map(([k, v]) => [k, v + 5]),
);
console.log(curved);
console.log(Object.keys({}).length === 0);
```

```text tab=Output
[ 'math', 'english', 'science' ]
[ 90, 75, 82 ]
[ [ 'math', 90 ], [ 'english', 75 ], [ 'science', 82 ] ]
math: 90
english: 75
science: 82
{ math: 95, english: 80, science: 87 }
true
```

All three ignore inherited and `Symbol` keys. The pattern `Object.fromEntries(Object.entries(obj).map(...))` is the standard way to "map over an object". An object is empty when `Object.keys(obj).length === 0`.

### Objects as Property Keys {#objects-as-property-keys}

**Object keys are always strings (or symbols), so an object used as a key is converted to the string `"[object Object]"`; two different objects therefore become the same key, and the second assignment overwrites the first. Use a `Map` when keys must be objects.**

```js tab
const a = {};
const b = { key: "b" };
const c = { key: "c" };
a[b] = 123; // the object key is converted to the string "[object Object]"
a[c] = 456; // the same string key: overwrites
console.log(a[b], Object.keys(a));
const m = new Map();
m.set(b, 123).set(c, 456); // a Map keeps object keys
console.log(m.get(b), m.size);
```

```text tab=Output
456 [ '[object Object]' ]
123 2
```

### Getters and Setters {#getters-and-setters}

**A getter** (`get prop()`) is a method that runs when a property is read, and **a setter** (`set prop(value)`) is a method that runs when a property is assigned; they let a property compute its value or validate new values while being used like a normal property.

```js tab
const account = {
  _balance: 1000,
  get balance() {
    return `৳${this._balance}`;
  },
  set balance(value) {
    if (value < 0) throw new RangeError("Balance cannot be negative");
    this._balance = value;
  },
};
console.log(account.balance);
account.balance = 1500;
console.log(account.balance);
try {
  account.balance = -5;
} catch (e) {
  console.log(e.name + ": " + e.message);
}
```

```text tab=Output
৳1000
৳1500
RangeError: Balance cannot be negative
```

**Uses:** computed values (`fullName` from `firstName` and `lastName`), validation, formatting, and keeping the internal representation private (in classes, combine them with `#private` fields). They can also be defined with `Object.defineProperty(obj, "prop", { get() {…}, set(v) {…} })`.

## Interview Questions {#interview-questions}

#### What are the ways to create an object in JavaScript?

**An object can be created with an object literal `{}`, `new Object()`, `Object.create(proto)`, a constructor function called with `new`, a `class`, or `Object.fromEntries()`;** the object literal is the most common, and `Object.create` is the way to choose the new object's prototype directly.

Explained above: [Ways to Create an Object](#ways-to-create-an-object)

#### How do you access, add and remove object properties? How do you check whether a property exists?

**Properties are read with dot notation (`obj.name`) when the key is a valid fixed name, and with bracket notation (`obj[key]`) when the key is in a variable, contains special characters or is a number; `in` checks for a property including inherited ones, while `Object.hasOwn()` checks only the object's own properties.**

Explained above: [Accessing, Adding and Removing Properties](#accessing-adding-and-removing-properties)

#### What is the difference between Object.keys(), Object.values() and Object.entries()?

**`Object.keys(obj)`** returns an array of the object's own enumerable property **names**, **`Object.values(obj)`** returns an array of their **values**, and **`Object.entries(obj)`** returns an array of **`[key, value]` pairs**; `Object.fromEntries()` turns such pairs back into an object.

Explained above: [Object.keys(), Object.values() and Object.entries()](#object-keys-object-values-and-object-entries)

#### What happens when an object is used as a key of another object?

**Object keys are always strings (or symbols), so an object used as a key is converted to the string `"[object Object]"`; two different objects therefore become the same key, and the second assignment overwrites the first. Use a `Map` when keys must be objects.**

Explained above: [Objects as Property Keys](#objects-as-property-keys)

#### What are getters and setters?

**A getter** (`get prop()`) is a method that runs when a property is read, and **a setter** (`set prop(value)`) is a method that runs when a property is assigned; they let a property compute its value or validate new values while being used like a normal property.

Explained above: [Getters and Setters](#getters-and-setters)

## References {#references}

- [Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — MDN Web Docs, accessed 2026-11-23
- [Object.keys()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys), [Object.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) and [Object.hasOwn()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn) — MDN Web Docs, accessed 2026-11-23
- [Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) — MDN Web Docs, accessed 2026-11-23
- [Object.create()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create) — MDN Web Docs, accessed 2026-11-23
- [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
