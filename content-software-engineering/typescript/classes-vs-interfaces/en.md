---
description: TypeScript notes on Classes vs Interfaces: Abstract Class vs Interface, Class vs Interface.
updated: 2026-11-24
layout: concepts
---

### Abstract Class vs Interface {#abstract-class-vs-interface}

**An interface is only a compile-time contract — it describes the shape a class must have and produces no JavaScript; an abstract class is a real (runtime) base class that can hold implemented methods, state and constructors as well as abstract members, but a class can extend only one of them while it can implement many interfaces.**

| Basis | Abstract class | Interface |
| --- | --- | --- |
| Implementation | An abstract class can contain implemented methods and properties with values. | An interface contains only declarations, with no implementation. |
| Runtime existence | An abstract class exists in the JavaScript output. | An interface is erased completely. |
| Constructor and state | An abstract class can have a constructor and instance fields. | An interface cannot have a constructor or state. |
| Multiple inheritance | A class can extend only one abstract class. | A class can implement many interfaces. |

### Class vs Interface {#class-vs-interface}

**A class is a blueprint for creating objects at runtime — it has an implementation, a constructor and can be instantiated with `new`; an interface only describes a shape for the type checker and disappears after compilation. Use an interface to describe data and contracts, and a class when you need objects with behaviour, state and identity.**

**When to use an interface:** API response shapes, props, DTOs and service contracts — plain data needs no class. **When to use a class:** when you need behaviour together with state (a shopping cart, a connection pool), inheritance, `instanceof` checks, or a framework that is class-based (NestJS, Angular).

## Interview Questions {#interview-questions}

#### What is the difference between an abstract class and an interface?

**An interface is only a compile-time contract — it describes the shape a class must have and produces no JavaScript; an abstract class is a real (runtime) base class that can hold implemented methods, state and constructors as well as abstract members, but a class can extend only one of them while it can implement many interfaces.**

Explained above: [Abstract Class vs Interface](#abstract-class-vs-interface)

#### What are the differences between classes and interfaces? When should you use each?

**A class is a blueprint for creating objects at runtime — it has an implementation, a constructor and can be instantiated with `new`; an interface only describes a shape for the type checker and disappears after compilation. Use an interface to describe data and contracts, and a class when you need objects with behaviour, state and identity.**

Explained above: [Class vs Interface](#class-vs-interface)

## References {#references}

- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — TypeScript Handbook (fields, readonly, constructors, getters and setters, implements, extends, override, member visibility, static members, abstract classes, parameter properties), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. GeeksforGeeks says that interfaces "cannot have constructors"; an interface cannot contain an implementation, but it can describe a construct signature (`new (x: string): T`), as the mixin `Constructor` type in [Mixins](/software-engineering/typescript/oop-principles-decorators-and-mixins#mixins) does (TypeScript Handbook).
