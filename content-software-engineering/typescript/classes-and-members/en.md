---
description: TypeScript notes on Classes and Members: Defining a Class, Parameter Properties, Getters and Setters, Static Members, Constructor Overloading.
updated: 2026-11-24
layout: concepts
---

### Defining a Class {#defining-a-class}

**A TypeScript class is a JavaScript class with type annotations: you declare each property with its type (and initialise it in the declaration or the constructor), type the constructor and method parameters and return values, and optionally add access modifiers such as `private` or `readonly`.**

```ts tab
class BankAccount {
  owner: string;                         // a property must be declared with its type
  private balance: number = 0;           // initialised where it is declared
  static readonly bankName = "IT Bank";  // belongs to the class, not to instances

  constructor(owner: string, initialDeposit: number) {
    this.owner = owner;
    this.deposit(initialDeposit);
  }
  deposit(amount: number): void {
    if (amount <= 0) throw new RangeError("Amount must be positive");
    this.balance += amount;
  }
  getBalance(): number {
    return this.balance;
  }
}
const account = new BankAccount("Rahim", 500);
account.deposit(250);
console.log(account.owner, account.getBalance(), BankAccount.bankName);
```

```text tab=Output
Rahim 750 IT Bank
```

```ts tab="Code with errors"
class BankAccount {
  owner: string;                         // never initialised
  private balance = 0;
  constructor(name: string) {}
}
const a = new BankAccount("Rahim");
a.balance = 1000000;                     // private
a.nickname = "R";                        // not declared
```

```text tab="tsc output"
example.ts(2,3): error TS2564: Property 'owner' has no initializer and is not definitely assigned in the constructor.
example.ts(7,3): error TS2341: Property 'balance' is private and only accessible within class 'BankAccount'.
example.ts(8,3): error TS2339: Property 'nickname' does not exist on type 'BankAccount'.
```

With `strict` (`strictPropertyInitialization`), every property must be initialised in its declaration or in the constructor, or marked optional (`?`) or with `!` when it is set elsewhere.

### Parameter Properties {#parameter-properties}

**Parameter properties** are a TypeScript shorthand: adding an access modifier or `readonly` to a constructor parameter (`constructor(private name: string)`) declares a class property with that name and assigns the argument to it automatically, so you do not have to write the property and the assignment separately.

```ts tab
class Product {
  constructor(
    public readonly sku: string,          // declares and assigns this.sku
    public name: string,
    private price: number,
  ) {}
  priceWithVat(): number {
    return this.price * 1.15;
  }
}
const p = new Product("P-100", "Pen", 20);
console.log(p.sku, p.name, p.priceWithVat());
console.log(Object.keys(p));
```

```text tab=Output
P-100 Pen 23
[ 'sku', 'name', 'price' ]
```

**Caution:** parameter properties are TypeScript-only syntax that generates JavaScript code, so they are **not erasable**: they are rejected by the `erasableSyntaxOnly` option and cannot run with Node.js type stripping. Some teams avoid them for that reason; NestJS and Angular use them heavily for dependency injection.

### Getters and Setters {#getters-and-setters}

**Getters (`get`) and setters (`set`) are methods that look like properties from outside: a getter runs when the property is read and a setter runs when it is assigned; they are used to compute values, validate input and control access to private fields.**

```ts tab
class Temperature {
  #celsius = 0;
  get celsius(): number {
    return this.#celsius;
  }
  set celsius(value: number) {
    if (value < -273.15) throw new RangeError("Below absolute zero");
    this.#celsius = value;
  }
  // computed, read-only
  get fahrenheit(): number {
    return (this.#celsius * 9) / 5 + 32;
  }
}
const t = new Temperature();
t.celsius = 25;
console.log(t.celsius, t.fahrenheit);
try {
  t.celsius = -300;
} catch (e) {
  console.log((e as Error).message);
}
```

```text tab=Output
25 77
Below absolute zero
```

```ts tab="Code with errors"
class Temperature {
  #celsius = 0;
  get fahrenheit(): number {
    return (this.#celsius * 9) / 5 + 32;
  }
}
new Temperature().fahrenheit = 100;      // a getter without a setter is read-only
```

```text tab="tsc output"
example.ts(7,19): error TS2540: Cannot assign to 'fahrenheit' because it is a read-only property.
```

### Static Members {#static-members}

**Static members** belong to the class itself rather than to each instance; they are accessed through the class name (`Config.version`, `Math.max`) and are used for constants, counters, factory methods and utility functions. TypeScript has no `static class` keyword, but a class with only static members — or, better, a plain module of functions — does the same job.

```ts tab
class IdGenerator {
  private static nextId = 1;              // shared by the whole class
  static readonly PREFIX = "ORD";
  static next(): string {
    return `${IdGenerator.PREFIX}-${IdGenerator.nextId++}`;
  }
  private constructor() {}                // prevents new IdGenerator()
}
console.log(IdGenerator.next(), IdGenerator.next());

class User {
  constructor(
    public name: string,
    public role: string,
  ) {}
  static fromJSON(json: string): User {   // a static factory method
    const data = JSON.parse(json) as { name: string; role: string };
    return new User(data.name, data.role);
  }
}
console.log(User.fromJSON('{"name": "Nadia", "role": "admin"}'));
```

```text tab=Output
ORD-1 ORD-2
User { name: 'Nadia', role: 'admin' }
```

A `private constructor` stops anyone from creating instances, which is how a "static class" or a **singleton** is enforced.

### Constructor Overloading {#constructor-overloading}

**TypeScript allows several constructor overload signatures followed by one implementation that is compatible with all of them; as with function overloads, the implementation must check which form was used. Often a simpler design is optional parameters or static factory methods.**

```ts tab
class Money {
  readonly amount: number;
  readonly currency: string;
  constructor(amount: number, currency: string);        // overload 1
  constructor(text: string);                            // overload 2: "120 BDT"
  constructor(a: number | string, currency?: string) {  // implementation
    if (typeof a === "string") {
      const [value, cur] = a.split(" ");
      this.amount = Number(value);
      this.currency = cur;
    } else {
      this.amount = a;
      this.currency = currency!;
    }
  }
}
console.log(new Money(120, "BDT"), new Money("75 USD"));
```

```text tab=Output
Money { amount: 120, currency: 'BDT' } Money { amount: 75, currency: 'USD' }
```

## Interview Questions {#interview-questions}

#### How do you define a class in TypeScript?

**A TypeScript class is a JavaScript class with type annotations: you declare each property with its type (and initialise it in the declaration or the constructor), type the constructor and method parameters and return values, and optionally add access modifiers such as `private` or `readonly`.**

Explained above: [Defining a Class](#defining-a-class)

#### What are parameter properties?

**Parameter properties** are a TypeScript shorthand: adding an access modifier or `readonly` to a constructor parameter (`constructor(private name: string)`) declares a class property with that name and assigns the argument to it automatically, so you do not have to write the property and the assignment separately.

Explained above: [Parameter Properties](#parameter-properties)

#### What are getters and setters?

**Getters (`get`) and setters (`set`) are methods that look like properties from outside: a getter runs when the property is read and a setter runs when it is assigned; they are used to compute values, validate input and control access to private fields.**

Explained above: [Getters and Setters](#getters-and-setters)

#### What are static properties and methods? Can you create a static class?

**Static members** belong to the class itself rather than to each instance; they are accessed through the class name (`Config.version`, `Math.max`) and are used for constants, counters, factory methods and utility functions. TypeScript has no `static class` keyword, but a class with only static members — or, better, a plain module of functions — does the same job.

Explained above: [Static Members](#static-members)

#### How do you overload a class constructor?

**TypeScript allows several constructor overload signatures followed by one implementation that is compatible with all of them; as with function overloads, the implementation must check which form was used. Often a simpler design is optional parameters or static factory methods.**

Explained above: [Constructor Overloading](#constructor-overloading)

## References {#references}

- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — TypeScript Handbook (fields, readonly, constructors, getters and setters, implements, extends, override, member visibility, static members, abstract classes, parameter properties), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
