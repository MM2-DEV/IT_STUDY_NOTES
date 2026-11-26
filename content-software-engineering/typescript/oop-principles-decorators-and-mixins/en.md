---
description: TypeScript notes on OOP Principles, Decorators and Mixins: OOP Principles in TypeScript, Decorators, Mixins.
updated: 2026-11-24
layout: concepts
---

### OOP Principles in TypeScript {#oop-principles-in-typescript}

**TypeScript supports all four OOP principles — encapsulation (access modifiers and `#private` fields), abstraction (interfaces and abstract classes), inheritance (`extends`) and polymorphism (method overriding and interfaces) — on top of JavaScript's prototype-based classes, while still allowing functional programming.**

The `PaymentMethod` example on [Inheritance and Abstraction](/software-engineering/typescript/inheritance-and-abstraction#abstract-classes) shows all four: `amount` is protected (encapsulation), `process` is abstract (abstraction), `Bkash` extends `PaymentMethod` (inheritance), and the loop calls `receipt()` on different classes (polymorphism). TypeScript has no method overloading by parameter types at runtime and no multiple class inheritance; mixins and interfaces are used instead.

### Decorators {#decorators}

**A decorator** is a function applied with the `@name` syntax to a class, method, accessor or field that receives the decorated item and can observe, replace or wrap it — used to add behaviour such as logging, validation, dependency injection or routing without changing the item's own code. TypeScript 5.0+ supports the standard ECMAScript decorators; older code uses the legacy `experimentalDecorators` form.

```ts tab
function logCall<This, Args extends unknown[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
) {
  return function (this: This, ...args: Args): Return {
    console.log(`calling ${String(context.name)}(${args.join(", ")})`);
    return target.call(this, ...args);
  };
}
class Calculator {
  @logCall
  add(a: number, b: number): number {
    return a + b;
  }
}
console.log(new Calculator().add(2, 3));
```

```text tab=Output
calling add(2, 3)
5
```

| Basis | Standard decorators (TypeScript 5.0+) | Legacy decorators (`experimentalDecorators`) |
| --- | --- | --- |
| Configuration | Standard decorators need no compiler flag. | Legacy decorators need `"experimentalDecorators": true`. |
| Used by | Standard decorators are used by new code. | Legacy decorators are used by NestJS, Angular and TypeORM. |

Decorators are not erasable syntax, so they need a compile step (they do not run with Node.js type stripping).

### Mixins {#mixins}

**A mixin** is a function that takes a class and returns a new class that extends it with extra members, so that behaviour from several sources can be combined into one class even though a class can extend only one base class.

```ts tab
type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt = new Date("2026-11-23");
  };
}
function Activatable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    active = false;
    activate() {
      this.active = true;
      return this;
    }
  };
}
class User {
  constructor(public name: string) {}
}
const SmartUser = Timestamped(Activatable(User));       // combine two mixins
const u = new SmartUser("Rahim").activate();
console.log(u.name, u.active, u.createdAt.toISOString().slice(0, 10));
```

```text tab=Output
Rahim true 2026-11-23
```

Mixins are useful for adding cross-cutting behaviour (timestamps, events, serialisation) to unrelated classes. In application code, **composition** — giving an object the helper objects it needs — is usually simpler.

## Interview Questions {#interview-questions}

#### Which OOP principles does TypeScript support?

**TypeScript supports all four OOP principles — encapsulation (access modifiers and `#private` fields), abstraction (interfaces and abstract classes), inheritance (`extends`) and polymorphism (method overriding and interfaces) — on top of JavaScript's prototype-based classes, while still allowing functional programming.**

Explained above: [OOP Principles in TypeScript](#oop-principles-in-typescript)

#### What are decorators?

**A decorator** is a function applied with the `@name` syntax to a class, method, accessor or field that receives the decorated item and can observe, replace or wrap it — used to add behaviour such as logging, validation, dependency injection or routing without changing the item's own code. TypeScript 5.0+ supports the standard ECMAScript decorators; older code uses the legacy `experimentalDecorators` form.

Explained above: [Decorators](#decorators)

#### What are mixins?

**A mixin** is a function that takes a class and returns a new class that extends it with extra members, so that behaviour from several sources can be combined into one class even though a class can extend only one base class.

Explained above: [Mixins](#mixins)

## References {#references}

- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — TypeScript Handbook (fields, readonly, constructors, getters and setters, implements, extends, override, member visibility, static members, abstract classes, parameter properties), accessed 2026-11-23
- [Mixins](https://www.typescriptlang.org/docs/handbook/mixins.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript 5.0: Decorators](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html) — TypeScript release notes (standard decorators), accessed 2026-11-23
- [Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html) — TypeScript Handbook (legacy `experimentalDecorators`), accessed 2026-11-23
- [Private class features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) — MDN Web Docs, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
