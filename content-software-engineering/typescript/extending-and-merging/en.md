---
description: TypeScript notes on Extending and Merging: Extending Interfaces and Types, Interface Extension vs Intersection, Declaration Merging.
updated: 2026-11-24
layout: concepts
---

### Extending Interfaces and Types {#extending-interfaces-and-types}

**Yes: an interface extends one or more interfaces (or object types) with `extends`, inheriting all their members; a type alias cannot use `extends`, but it combines types with an intersection `&`, which produces a type that has all the members of both.**

```ts tab
interface Person {
  name: string;
}
interface Employee extends Person {
  employeeId: number;
}
// a chain of extension
interface Manager extends Employee {
  reports: Employee[];
}

type Animal = { name: string };
type Dog = Animal & { breed: string };                        // "extending" a type with &

// an interface can extend a type alias
interface Pet extends Animal {
  owner: string;
}
type AdminUser = Employee & { permissions: string[] };       // a type can intersect an interface

const m: Manager = {
  name: "Nadia",
  employeeId: 1,
  reports: [{ name: "Rahim", employeeId: 2 }],
};
const d: Dog = { name: "Rex", breed: "Labrador" };
const p: Pet = { name: "Tom", owner: "Karim" };
const a: AdminUser = {
  name: "Sara",
  employeeId: 3,
  permissions: ["delete"],
};
console.log(m.reports.length, d.breed, p.owner, a.permissions);
```

```text tab=Output
1 Labrador Karim [ 'delete' ]
```

An interface can extend **several** types at once: `interface C extends A, B {}`. Interfaces and type aliases can be mixed freely, as the last two lines show.

### Interface Extension vs Intersection {#interface-extension-vs-intersection}

**Both combine the members of several types, but `extends` checks that the new interface is compatible with the one it extends and reports a conflict as an error, while an intersection `&` never reports a conflict — conflicting property types simply intersect, often producing `never` and an unusable type.**

```ts tab="Code with errors"
interface A {
  id: number;
}
// conflict: reported here
interface B extends A {
  id: string;
}

type C = { id: number };
type D = C & { id: string };                    // no error here...
const d: D = { id: 1 };                         // ...but id is now number & string = never
```

```text tab="tsc output"
example.ts(5,11): error TS2430: Interface 'B' incorrectly extends interface 'A'.
  Types of property 'id' are incompatible.
    Type 'string' is not assignable to type 'number'.
example.ts(11,16): error TS2322: Type 'number' is not assignable to type 'never'.
```

The TypeScript documentation recommends interfaces with `extends` for object types that build on each other, partly for these better error messages.

### Declaration Merging {#declaration-merging}

**Declaration merging** is TypeScript's behaviour of combining two or more declarations with the same name into one definition; the most common case is interfaces — two `interface User` declarations become one interface with the members of both — and it is how libraries let you add your own properties to their types.

```ts tab
interface Settings {
  theme: string;
}
// merged with the declaration above
interface Settings {
  language: string;
}
const s: Settings = { theme: "dark", language: "bn" };
console.log(s);

declare global {
  // add a property to a built-in type
  interface Window {
    appVersion: string;
  }
}
export {};
```

```text tab=Output
{ theme: 'dark', language: 'bn' }
```

1. **Interfaces with the same name merge**; if the same property appears in both, it must have the **same** type.
2. **Type aliases do not merge**: a second `type User` is a "Duplicate identifier" error (shown on [Interfaces and Type Aliases](/software-engineering/typescript/interfaces-and-type-aliases)).
3. **Real uses (module augmentation):** adding `appVersion` to the global `Window`, adding `user` to Express's `Request`, or adding fields to NextAuth's `Session` type.

**Pitfall:** accidental merging — two files that declare an interface with the same global name are merged silently. Use modules (files with `import`/`export`) to keep names local.

## Interview Questions {#interview-questions}

#### Can an interface extend another interface? Can a type extend another type?

**Yes: an interface extends one or more interfaces (or object types) with `extends`, inheriting all their members; a type alias cannot use `extends`, but it combines types with an intersection `&`, which produces a type that has all the members of both.**

Explained above: [Extending Interfaces and Types](#extending-interfaces-and-types)

#### What is the difference between interface extension and an intersection type?

**Both combine the members of several types, but `extends` checks that the new interface is compatible with the one it extends and reports a conflict as an error, while an intersection `&` never reports a conflict — conflicting property types simply intersect, often producing `never` and an unusable type.**

Explained above: [Interface Extension vs Intersection](#interface-extension-vs-intersection)

#### What is declaration merging?

**Declaration merging** is TypeScript's behaviour of combining two or more declarations with the same name into one definition; the most common case is interfaces — two `interface User` declarations become one interface with the members of both — and it is how libraries let you add your own properties to their types.

Explained above: [Declaration Merging](#declaration-merging)

## References {#references}

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) — TypeScript Handbook (interfaces, optional and readonly properties, extending, intersections), accessed 2026-11-23
- [Everyday Types: Differences Between Type Aliases and Interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces) — TypeScript Handbook, accessed 2026-11-23
- [Declaration Merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
