---
description: JavaScript notes on Object-Oriented Programming and Patterns: The Four OOP Principles in JavaScript, Design Patterns and the Singleton.
updated: 2026-11-24
layout: concepts
---

### The Four OOP Principles in JavaScript {#the-four-oop-principles-in-javascript}

**Object-oriented programming (OOP)** is a programming style that organises code into objects that combine data (properties) and behaviour (methods); its four principles are **encapsulation**, **abstraction**, **inheritance** and **polymorphism**, and JavaScript supports all four through objects, prototypes and classes.

```js tab
class Shape {
  // abstraction
  area() {
    throw new Error("area() must be implemented");
  }
  describe() {
    return `${this.constructor.name} with area ${this.area().toFixed(2)}`;
  }
}
// inheritance
class Circle extends Shape {
  #r; // encapsulation
  constructor(r) {
    super();
    this.#r = r;
  }
  // polymorphism
  area() {
    return Math.PI * this.#r ** 2;
  }
}
class Square extends Shape {
  constructor(s) {
    super();
    this.s = s;
  }
  area() {
    return this.s ** 2;
  }
}
for (const shape of [new Circle(1), new Square(3)]) {
  console.log(shape.describe());
}
```

```text tab=Output
Circle with area 3.14
Square with area 9.00
```

| Principle | Meaning | In JavaScript |
| --- | --- | --- |
| Encapsulation | Encapsulation means keeping data and the code that uses it together and hiding internal details. | JavaScript provides encapsulation with `#private` fields, closures and modules. |
| Abstraction | Abstraction means exposing only what is needed and hiding complexity. | JavaScript provides abstraction with public methods such as `describe()` over private details; it has no `abstract` keyword (TypeScript does). |
| Inheritance | Inheritance means reusing and extending the behaviour of another type. | JavaScript provides inheritance with prototypes and `extends`. |
| Polymorphism | Polymorphism means that different types respond to the same method in their own way. | In JavaScript, `Circle` and `Square` both answer `area()` differently, and `describe()` works with either. |

**Follow-up:** "Composition or inheritance?" — prefer **composition** (building objects from smaller objects or functions) over deep inheritance hierarchies; React itself is built on composition.

### Design Patterns and the Singleton {#design-patterns-and-the-singleton}

**A design pattern** is a reusable solution to a common design problem. Common JavaScript patterns are the **module** pattern (private state with a public interface), **singleton** (only one instance), **factory** (a function that creates objects), **observer / publish–subscribe** (event listeners), **decorator** (wrapping a function to add behaviour) and **prototype** (creating objects from an existing object).

**A singleton** ensures that a class has only **one** instance and gives a global access point to it — for example one configuration object, one logger, or one database connection pool.

```js tab
class Config {
  static #instance = null;
  constructor() {
    if (Config.#instance) return Config.#instance; // return the existing instance
    this.settings = { env: "production" };
    Config.#instance = this;
  }
  static getInstance() {
    return Config.#instance ?? new Config();
  }
}
const a = new Config();
const b = Config.getInstance();
console.log(a === b, new Config() === a);
```

```text tab=Output
true true
```

In modern JavaScript the simplest singleton is an **ES module** that exports one object: a module is evaluated only once, so every `import` receives the same instance. **Pitfall:** singletons are global state, which makes testing harder; in a Next.js server, a module-level singleton is **shared between all users' requests**, so never store per-user data in it.

## Interview Questions {#interview-questions}

#### What is object-oriented programming? How does JavaScript support its four principles?

**Object-oriented programming (OOP)** is a programming style that organises code into objects that combine data (properties) and behaviour (methods); its four principles are **encapsulation**, **abstraction**, **inheritance** and **polymorphism**, and JavaScript supports all four through objects, prototypes and classes.

Explained above: [The Four OOP Principles in JavaScript](#the-four-oop-principles-in-javascript)

#### What design patterns are commonly used in JavaScript? How do you implement a singleton?

**A design pattern** is a reusable solution to a common design problem. Common JavaScript patterns are the **module** pattern (private state with a public interface), **singleton** (only one instance), **factory** (a function that creates objects), **observer / publish–subscribe** (event listeners), **decorator** (wrapping a function to add behaviour) and **prototype** (creating objects from an existing object).

Explained above: [Design Patterns and the Singleton](#design-patterns-and-the-singleton)

## References {#references}

- [Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — MDN Web Docs, accessed 2026-11-23
- [Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) — MDN Web Docs, accessed 2026-11-23
- [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) and [Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
