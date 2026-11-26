---
description: JavaScript notes on Classes: Classes vs Constructor Functions, Class vs Object, Inheritance with extends and super, Private Fields and Static Members.
updated: 2026-11-24
layout: concepts
---

### Classes vs Constructor Functions {#classes-vs-constructor-functions}

**A class** (ES2015) is a template for creating objects with the same properties and methods; it is mainly **syntactic sugar over constructor functions and prototypes** — methods are stored on the prototype — but it adds stricter rules and features such as `extends`, `super`, private `#fields` and static members.

```js tab
class Animal {
  #sound; // a private field
  static count = 0; // a static property (on the class)
  constructor(name, sound) {
    this.name = name;
    this.#sound = sound;
    Animal.count++;
  }
  speak() {
    return `${this.name} says ${this.#sound}`;
  }
  get description() {
    return `Animal: ${this.name}`;
  }
  static compare(a, b) {
    return a.name.localeCompare(b.name);
  }
}
class Dog extends Animal {
  constructor(name) {
    super(name, "woof"); // must call super before using this
    this.tricks = [];
  }
  // override and reuse the parent method
  speak() {
    return `${super.speak()}! (a dog)`;
  }
}
const d = new Dog("Rex");
console.log(d.speak(), "|", d.description, "|", Animal.count);
console.log(d instanceof Dog, d instanceof Animal, typeof Animal);
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
try {
  Animal("x");
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
console.log(d.sound);
```

```text tab=Output
Rex says woof! (a dog) | Animal: Rex | 1
true true function
true
TypeError: Class constructor Animal cannot be invoked without 'new'
undefined
```

`typeof Animal` is `"function"`: a class is a special function, and `Dog.prototype` inherits from `Animal.prototype`, exactly as with constructor functions.

| Basis | ES2015 class | ES5 constructor function |
| --- | --- | --- |
| Calling without `new` | A class throws a `TypeError` when called without `new`. | A constructor function runs as a plain function without `new`, which causes bugs. |
| Hoisting | A class is in the Temporal Dead Zone until its declaration. | A function declaration is fully hoisted. |
| Strict mode | A class body is always in strict mode. | A constructor function is strict only if you enable it. |

### Class vs Object {#class-vs-object}

**A class** is a blueprint that describes what properties and methods its objects will have, while **an object** (an instance) is a concrete value created from that blueprint, with its own data; one class can create many objects.

### Inheritance with extends and super {#inheritance-with-extends-and-super}

**`class Child extends Parent`** makes `Child` inherit `Parent`'s methods and static members by linking `Child.prototype` to `Parent.prototype`; **`super(...)`** calls the parent constructor, and **`super.method()`** calls the parent's version of a method that the child overrides.

In the `Dog` example above:

1. `Dog extends Animal` links the prototypes, so `d.description` (defined in `Animal`) works on a `Dog`.
2. `super(name, "woof")` runs the `Animal` constructor to set up `name` and `#sound`.
3. `Dog`'s `speak()` **overrides** `Animal`'s `speak()`, and `super.speak()` reuses the parent's result.

**Rules:**

1. A derived class constructor **must call `super()` before using `this`**:

```js tab
class Base {
  constructor() {
    this.x = 1;
  }
}
class Child extends Base {
  constructor() {
    this.y = 2; // used this before super()
    super();
  }
}
try {
  new Child();
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
```

```text tab=Output
ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
```

2. If a child class has no constructor, a default one calls `super(...args)` automatically.
3. A class can have only **one** `constructor`; writing two is a `SyntaxError`.
4. JavaScript has **single inheritance**: a class can extend only one class. Behaviour from several sources is combined with **mixins** or composition.

### Private Fields and Static Members {#private-fields-and-static-members}

**Private fields and methods** (`#name`, ES2022) can be accessed only inside the class body — not by instances' outside code, not by subclasses — and are enforced by the language at runtime; **static members** (`static`) belong to the class itself rather than to instances, and are used for helpers, factories, counters and constants.

```js tab
class A {
  #secret = 1;
}
console.log(new A().#secret);
```

```text tab=Output
SyntaxError: Private field '#secret' must be declared in an enclosing class
```

In the `Animal` example, `d.sound` is `undefined` because the field is `#sound`, and `Animal.count` and `Animal.compare` are called on the class, not on an instance.

## Interview Questions {#interview-questions}

#### What are classes in JavaScript? How are they different from constructor functions?

**A class** (ES2015) is a template for creating objects with the same properties and methods; it is mainly **syntactic sugar over constructor functions and prototypes** — methods are stored on the prototype — but it adds stricter rules and features such as `extends`, `super`, private `#fields` and static members.

Explained above: [Classes vs Constructor Functions](#classes-vs-constructor-functions)

#### What is the difference between a class and an object?

**A class** is a blueprint that describes what properties and methods its objects will have, while **an object** (an instance) is a concrete value created from that blueprint, with its own data; one class can create many objects.

Explained above: [Class vs Object](#class-vs-object)

#### How does inheritance work with classes? What do extends and super do?

**`class Child extends Parent`** makes `Child` inherit `Parent`'s methods and static members by linking `Child.prototype` to `Parent.prototype`; **`super(...)`** calls the parent constructor, and **`super.method()`** calls the parent's version of a method that the child overrides.

Explained above: [Inheritance with extends and super](#inheritance-with-extends-and-super)

#### What are private fields and static members?

**Private fields and methods** (`#name`, ES2022) can be accessed only inside the class body — not by instances' outside code, not by subclasses — and are enforced by the language at runtime; **static members** (`static`) belong to the class itself rather than to instances, and are used for helpers, factories, counters and constants.

Explained above: [Private Fields and Static Members](#private-fields-and-static-members)

## References {#references}

- [Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — MDN Web Docs, accessed 2026-11-23
- [Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) — MDN Web Docs, accessed 2026-11-23
- [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) and [Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
