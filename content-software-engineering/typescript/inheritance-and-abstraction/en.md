---
description: TypeScript notes on Inheritance and Abstraction: Inheritance, super and override, Abstract Classes, The implements Keyword.
updated: 2026-11-24
layout: concepts
---

### Inheritance, super and override {#inheritance-super-and-override}

**Inheritance lets a class (the subclass) reuse and extend another class (the base class) with `extends`; the subclass constructor must call `super(...)` to run the base constructor before using `this`, and a subclass can replace (override) a base method — marked with the `override` keyword (TypeScript 4.3+) so that the compiler checks that the base method really exists.**

```ts tab
class Vehicle {
  constructor(
    protected brand: string,
    protected speed = 0,
  ) {}
  accelerate(by: number): string {
    this.speed += by;
    return `${this.brand} at ${this.speed} km/h`;
  }
  describe(): string {
    return `Vehicle: ${this.brand}`;
  }
}
class Car extends Vehicle {
  constructor(
    brand: string,
    private doors: number,
  ) {
    super(brand);                                   // call the base constructor first
  }
  override describe(): string {                     // replace the base method
    return `${super.describe()} with ${this.doors} doors`;   // and reuse it
  }
}
const car = new Car("Toyota", 4);
console.log(car.accelerate(60));                    // inherited method
console.log(car.describe());
console.log(car instanceof Car, car instanceof Vehicle);
```

```text tab=Output
Toyota at 60 km/h
Vehicle: Toyota with 4 doors
true true
```

```ts tab="Code with errors"
class Vehicle {
  describe(): string {
    return "vehicle";
  }
}
class Car extends Vehicle {
  constructor(private doors: number) {
    console.log(this.doors);                        // this before super()
    super();
  }
  // typo: no such base method
  override describes(): string {
    return "car";
  }
}
```

```text tab="tsc output"
example.ts(8,17): error TS17009: 'super' must be called before accessing 'this' in the constructor of a derived class.
example.ts(12,12): error TS4117: This member cannot have an 'override' modifier because it is not declared in the base class 'Vehicle'. Did you mean 'describe'?
```

Turn on `noImplicitOverride` in `tsconfig.json` to make `override` required on every overriding method; then renaming a base method shows every subclass that must change.

### Abstract Classes {#abstract-classes}

**An abstract class** is a base class marked `abstract` that cannot be instantiated directly; it can contain implemented methods and shared state, plus `abstract` methods that have no body and **must** be implemented by every concrete subclass.

```ts tab
abstract class PaymentMethod {
  constructor(protected amount: number) {}
  abstract process(): string;                         // no body: subclasses must implement it
  receipt(): string {                                 // shared, implemented logic
    return `Receipt: ${this.process()} (${this.amount} BDT)`;
  }
}
class Bkash extends PaymentMethod {
  process(): string {
    return "paid with bKash";
  }
}
class Card extends PaymentMethod {
  process(): string {
    return "paid by card";
  }
}
const payments: PaymentMethod[] = [new Bkash(500), new Card(1200)];
for (const p of payments) console.log(p.receipt());
```

```text tab=Output
Receipt: paid with bKash (500 BDT)
Receipt: paid by card (1200 BDT)
```

```ts tab="Code with errors"
abstract class PaymentMethod {
  abstract process(): string;
}
const p = new PaymentMethod();
class Nagad extends PaymentMethod {}                   // does not implement process
```

```text tab="tsc output"
example.ts(4,11): error TS2511: Cannot create an instance of an abstract class.
example.ts(5,7): error TS2515: Non-abstract class 'Nagad' does not implement inherited abstract member process from class 'PaymentMethod'.
```

Use an abstract class when several related classes share **code** as well as a contract (the template-method pattern: `receipt()` calls `process()`, which each subclass provides).

### The implements Keyword {#the-implements-keyword}

**`implements` makes a class promise to satisfy an interface (or several); the compiler checks that the class has every member the interface requires, with compatible types. It only checks — it does not add any code or change the class's type.**

```ts tab
interface Logger {
  log(message: string): void;
}
interface Closable {
  close(): Promise<void>;
}
class FileLogger implements Logger, Closable {       // a class can implement several interfaces
  private lines: string[] = [];
  log(message: string): void {
    this.lines.push(message);
  }
  async close(): Promise<void> {
    console.log(`flushed ${this.lines.length} lines`);
  }
}
function run(logger: Logger) {                         // code depends on the interface
  logger.log("started");
  logger.log("finished");
}
const fl = new FileLogger();
run(fl);
fl.close();
```

```text tab=Output
flushed 2 lines
```

```ts tab="Code with errors"
interface Logger {
  log(message: string): void;
}
class ConsoleLogger implements Logger {
  // wrong method name
  write(message: string) {
    console.log(message);
  }
}
```

```text tab="tsc output"
example.ts(4,7): error TS2420: Class 'ConsoleLogger' incorrectly implements interface 'Logger'.
  Property 'log' is missing in type 'ConsoleLogger' but required in type 'Logger'.
```

Depending on interfaces instead of concrete classes (dependency inversion) makes code easy to test: a test can pass a fake `Logger`.

## Interview Questions {#interview-questions}

#### What is inheritance? How do you use super and override?

**Inheritance lets a class (the subclass) reuse and extend another class (the base class) with `extends`; the subclass constructor must call `super(...)` to run the base constructor before using `this`, and a subclass can replace (override) a base method — marked with the `override` keyword (TypeScript 4.3+) so that the compiler checks that the base method really exists.**

Explained above: [Inheritance, super and override](#inheritance-super-and-override)

#### What is an abstract class?

**An abstract class** is a base class marked `abstract` that cannot be instantiated directly; it can contain implemented methods and shared state, plus `abstract` methods that have no body and **must** be implemented by every concrete subclass.

Explained above: [Abstract Classes](#abstract-classes)

#### What does the implements keyword do?

**`implements` makes a class promise to satisfy an interface (or several); the compiler checks that the class has every member the interface requires, with compatible types. It only checks — it does not add any code or change the class's type.**

Explained above: [The implements Keyword](#the-implements-keyword)

## References {#references}

- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — TypeScript Handbook (fields, readonly, constructors, getters and setters, implements, extends, override, member visibility, static members, abstract classes, parameter properties), accessed 2026-11-23
- [TypeScript 4.3: override and noImplicitOverride](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-3.html) — TypeScript release notes, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
