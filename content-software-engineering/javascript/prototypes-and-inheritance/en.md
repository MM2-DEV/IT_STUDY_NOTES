---
description: JavaScript notes on Prototypes and Inheritance: Prototypes and Prototypal Inheritance, The Prototype Chain, __proto__ vs prototype, Object.create() vs new.
updated: 2026-11-24
layout: concepts
---

### Prototypes and Prototypal Inheritance {#prototypes-and-prototypal-inheritance}

**Every JavaScript object has a hidden link, `[[Prototype]]`, to another object called its prototype; when you read a property that the object does not have, JavaScript looks for it on the prototype, then on the prototype's prototype, and so on.** This way of sharing properties and methods between objects is called **prototypal inheritance**.

```js tab
const animal = {
  eats: true,
  describe() {
    return `${this.name} eats: ${this.eats}`;
  },
};
const rabbit = Object.create(animal); // rabbit's prototype is animal
rabbit.name = "Rabbit";
console.log(rabbit.describe()); // found on the prototype
console.log(Object.hasOwn(rabbit, "eats"), "eats" in rabbit);
console.log(Object.getPrototypeOf(rabbit) === animal);
console.log(Object.getPrototypeOf(animal) === Object.prototype);
console.log(Object.getPrototypeOf(Object.prototype));
rabbit.eats = false; // shadows the prototype property
console.log(rabbit.describe(), animal.eats);
```

```text tab=Output
Rabbit eats: true
false true
true
true
null
Rabbit eats: false true
```

1. `rabbit` has no `describe` or `eats` of its own; both are found on `animal`, its prototype.
2. Inside `describe`, `this` is still `rabbit` (the object the method was called on), so `this.name` works.
3. **Reading** goes up the chain, but **writing** always creates an own property on the object (`rabbit.eats = false` does not change `animal`).
4. Read and change the prototype with `Object.getPrototypeOf(obj)` and `Object.setPrototypeOf(obj, proto)`; `obj.__proto__` is an old accessor for the same link.

### The Prototype Chain {#the-prototype-chain}

**The prototype chain** is the series of prototype links from an object to its prototype, to that prototype's prototype, and so on, ending at `Object.prototype`, whose prototype is `null`; property lookups travel up this chain until the property is found or the end is reached.

```js tab
const arr = [1, 2];
console.log(Object.getPrototypeOf(arr) === Array.prototype);
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);
console.log(arr.hasOwnProperty("length"), typeof arr.map, typeof arr.toString);
```

```text tab=Output
true
true
true function function
```

For the array `arr`, the chain is:

1. `arr` itself — it owns `0`, `1` and `length`.
2. `Array.prototype` — it provides `map`, `filter`, `push` and so on.
3. `Object.prototype` — it provides `toString`, `hasOwnProperty` and so on.
4. `null` — the end of the chain; a property not found by now is `undefined`.

### __proto__ vs prototype {#proto-vs-prototype}

**`prototype`** is a property of **constructor functions and classes**: it is the object that will become the prototype of instances created with `new`; **`__proto__`** (better: `Object.getPrototypeOf(obj)`) is the link that **every object** has to its own prototype. So `instance.__proto__ === Constructor.prototype`.

```js tab
function Dog(name) {
  this.name = name;
}
Dog.prototype.bark = function () {
  return `${this.name} says woof`;
};
const rex = new Dog("Rex");
console.log(rex.bark());
console.log(
  rex.__proto__ === Dog.prototype,
  Object.getPrototypeOf(rex) === Dog.prototype,
);
console.log(typeof Dog.prototype, rex.prototype);
console.log(Dog.prototype.constructor === Dog);
const fido = new Dog("Fido");
console.log(rex.bark === fido.bark); // one shared method on the prototype
```

```text tab=Output
Rex says woof
true true
object undefined
true
true
```

| Basis | `prototype` | `__proto__` |
| --- | --- | --- |
| Belongs to | `prototype` belongs to functions and classes. | `__proto__` belongs to every object. |
| Meaning | `prototype` is the object that instances created with `new` will inherit from. | `__proto__` is the object this object actually inherits from. |
| Modern API | `prototype` is a normal, standard property. | `__proto__` is a legacy accessor; use `Object.getPrototypeOf` and `Object.setPrototypeOf` instead. |

### Object.create() vs new {#object-create-vs-new}

**`new Constructor()`** creates an object whose prototype is `Constructor.prototype` **and runs the constructor** to initialise it; **`Object.create(proto)`** only creates an object with the given prototype and runs no constructor, so the object starts empty.

```js tab
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hi, I am ${this.name}`;
};

const p1 = new Person("Rahim"); // runs the constructor
const p2 = Object.create(Person.prototype); // same prototype, the constructor is NOT run
console.log(p1.name, p2.name, p2.greet());

const p3 = Person("Karim"); // forgot new: runs as a plain function
console.log(p3, globalThis.name);
```

```text tab=Output
Rahim undefined Hi, I am undefined
undefined Karim
```

| Basis | `new Constructor()` | `Object.create(proto)` |
| --- | --- | --- |
| Prototype of the new object | With `new`, the prototype is `Constructor.prototype`. | With `Object.create`, the prototype is whatever object you pass. |
| Constructor | `new` runs the constructor function. | `Object.create` does not run any constructor. |

**The trap in the last two lines:** calling a constructor function **without `new`** runs it as a plain function, so it returns `undefined`, and in non-strict mode `this` is the global object — `this.name = name` created a global variable `name`. A class constructor cannot be called without `new` (it throws), which prevents this bug.

## Interview Questions {#interview-questions}

#### What is a prototype? What is prototypal inheritance?

**Every JavaScript object has a hidden link, `[[Prototype]]`, to another object called its prototype; when you read a property that the object does not have, JavaScript looks for it on the prototype, then on the prototype's prototype, and so on.** This way of sharing properties and methods between objects is called **prototypal inheritance**.

Explained above: [Prototypes and Prototypal Inheritance](#prototypes-and-prototypal-inheritance)

#### What is the prototype chain?

**The prototype chain** is the series of prototype links from an object to its prototype, to that prototype's prototype, and so on, ending at `Object.prototype`, whose prototype is `null`; property lookups travel up this chain until the property is found or the end is reached.

Explained above: [The Prototype Chain](#the-prototype-chain)

#### What is the difference between __proto__ and prototype?

**`prototype`** is a property of **constructor functions and classes**: it is the object that will become the prototype of instances created with `new`; **`__proto__`** (better: `Object.getPrototypeOf(obj)`) is the link that **every object** has to its own prototype. So `instance.__proto__ === Constructor.prototype`.

Explained above: [__proto__ vs prototype](#proto-vs-prototype)

#### What is the difference between Object.create() and new?

**`new Constructor()`** creates an object whose prototype is `Constructor.prototype` **and runs the constructor** to initialise it; **`Object.create(proto)`** only creates an object with the given prototype and runs no constructor, so the object starts empty.

Explained above: [Object.create() vs new](#object-create-vs-new)

## References {#references}

- [Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — MDN Web Docs, accessed 2026-11-23
- [Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) — MDN Web Docs, accessed 2026-11-23
- [Object.create()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create) — MDN Web Docs, accessed 2026-11-23
- [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
