---
description: TypeScript notes on Access Control and readonly: Access Modifiers: public, private and protected, readonly Class Members and Class Constants.
updated: 2026-11-24
layout: concepts
---

### Access Modifiers: public, private and protected {#access-modifiers-public-private-and-protected}

**Access modifiers control where a class member can be used: `public` (the default) can be used anywhere; `private` only inside the class that declares it; `protected` inside that class and its subclasses. They are checked only at compile time — JavaScript's own `#private` fields are enforced at runtime.**

```ts tab
class Employee {
  public name: string;               // accessible everywhere (default)
  protected salary: number;          // this class and subclasses
  private pin: string;               // only this class
  #ssn = "123-45";                   // JavaScript private: enforced at runtime

  constructor(name: string, salary: number, pin: string) {
    this.name = name;
    this.salary = salary;
    this.pin = pin;
  }
  checkPin(p: string): boolean {
    return p === this.pin;
  }
}
class Manager extends Employee {
  raise(percent: number): number {
    this.salary *= 1 + percent / 100;   // protected: allowed in a subclass
    return this.salary;
  }
}
const m = new Manager("Nadia", 1000, "9999");
console.log(m.name, m.raise(10), m.checkPin("9999"));
console.log((m as any).pin, Object.keys(m));             // TS private still exists at runtime
```

```text tab=Output
Nadia 1100 true
9999 [ 'name', 'salary', 'pin' ]
```

```ts tab="Code with errors"
class Employee {
  protected salary = 1000;
  private pin = "9999";
  #ssn = "123-45";
}
const e = new Employee();
e.salary;
e.pin;
e.#ssn;
```

```text tab="tsc output"
example.ts(7,3): error TS2445: Property 'salary' is protected and only accessible within class 'Employee' and its subclasses.
example.ts(8,3): error TS2341: Property 'pin' is private and only accessible within class 'Employee'.
example.ts(9,3): error TS18013: Property '#ssn' is not accessible outside class 'Employee' because it has a private identifier.
```

| Modifier | Inside the class | In a subclass | Outside the class |
| --- | --- | --- | --- |
| `public` | A public member is accessible inside the class. | A public member is accessible in subclasses. | A public member is accessible from outside. |
| `protected` | A protected member is accessible inside the class. | A protected member is accessible in subclasses. | A protected member is not accessible from outside. |
| `private` | A private member is accessible inside the class. | A private member is not accessible in subclasses. | A private member is not accessible from outside. |

| Basis | TypeScript `private` | JavaScript `#private` |
| --- | --- | --- |
| Enforced | `private` is enforced only by the compiler. | `#private` is enforced by the JavaScript engine at runtime. |
| Runtime visibility | A `private` property is a normal property in the output, visible with `Object.keys` and `as any`. | A `#private` field is invisible and inaccessible from outside the class. |

The **default** access modifier is `public`.

### readonly Class Members and Class Constants {#readonly-class-members-and-class-constants}

**A `readonly` property can be assigned only where it is declared or inside the constructor; after that, any assignment is a compile error. Class constants are written as `static readonly` properties.**

```ts tab
class Circle {
  static readonly PI = 3.14159;                  // a class constant
  readonly radius: number;
  constructor(radius: number) {
    this.radius = radius;                        // allowed in the constructor
  }
  area(): number {
    return Circle.PI * this.radius ** 2;
  }
}
const c = new Circle(2);
console.log(Circle.PI, c.radius, c.area().toFixed(2));
```

```text tab=Output
3.14159 2 12.57
```

```ts tab="Code with errors"
class Circle {
  static readonly PI = 3.14159;
  readonly radius: number;
  constructor(radius: number) {
    this.radius = radius;
  }
  grow() {
    this.radius += 1; // not allowed outside the constructor
  }
}
Circle.PI = 3;
```

```text tab="tsc output"
example.ts(8,10): error TS2540: Cannot assign to 'radius' because it is a read-only property.
example.ts(11,8): error TS2540: Cannot assign to 'PI' because it is a read-only property.
```

Like other TypeScript modifiers, `readonly` is not enforced at runtime.

## Interview Questions {#interview-questions}

#### What are access modifiers? What is the difference between public, private and protected?

**Access modifiers control where a class member can be used: `public` (the default) can be used anywhere; `private` only inside the class that declares it; `protected` inside that class and its subclasses. They are checked only at compile time — JavaScript's own `#private` fields are enforced at runtime.**

Explained above: [Access Modifiers: public, private and protected](#access-modifiers-public-private-and-protected)

#### What is the readonly modifier in a class? How do you create class constants?

**A `readonly` property can be assigned only where it is declared or inside the constructor; after that, any assignment is a compile error. Class constants are written as `static readonly` properties.**

Explained above: [readonly Class Members and Class Constants](#readonly-class-members-and-class-constants)

## References {#references}

- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — TypeScript Handbook (fields, readonly, constructors, getters and setters, implements, extends, override, member visibility, static members, abstract classes, parameter properties), accessed 2026-11-23
- [Private class features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) — MDN Web Docs, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23

Issues found in the interview sources and how they were resolved:

1. GeeksforGeeks presents `private` as hiding members; TypeScript `private` is checked only at compile time and the property remains visible at runtime, while `#private` fields are hidden at runtime (verified above).
