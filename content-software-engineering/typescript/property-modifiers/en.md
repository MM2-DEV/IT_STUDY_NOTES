---
description: TypeScript notes on Property Modifiers: Optional Properties, readonly Properties.
updated: 2026-11-24
layout: concepts
---

### Optional Properties {#optional-properties}

**An optional property** is a property marked with `?` (`email?: string`) that an object may leave out; its type automatically includes `undefined`, so TypeScript forces you to check it before using it.

```ts tab
interface Profile {
  name: string;
  phone?: string;                       // may be missing
}
function contact(p: Profile): string {
  // p.phone.length;                    // error: 'p.phone' is possibly 'undefined'
  return p.phone ? `Call ${p.phone}` : `Email ${p.name}`;
}
console.log(contact({ name: "Rahim" }), contact({ name: "Nadia", phone: "01711000000" }));
```

```text tab=Output
Email Rahim Call 01711000000
```

Optional **parameters** work the same way: `function f(x?: number)` (see [Parameters](/software-engineering/typescript/parameters)).

### readonly Properties {#readonly-properties}

**A `readonly` property can be set when the object is created but cannot be reassigned afterwards; TypeScript reports any assignment as a compile-time error, but `readonly` is not enforced at runtime and is shallow. `Readonly<T>`, `readonly` arrays and `as const` make whole objects read-only.**

```ts tab="Code with errors"
interface Config {
  readonly apiUrl: string;
  readonly retries: number;
  options: { timeout: number };
}
const config: Config = {
  apiUrl: "https://api.example.com",
  retries: 3,
  options: { timeout: 5000 },
};
config.apiUrl = "http://other.com";      // error: readonly
config.options.timeout = 1000;           // allowed: readonly is shallow
const ids: readonly number[] = [1, 2, 3];
ids.push(4);                              // error: no push on a readonly array
const frozen: Readonly<{ a: number }> = { a: 1 };
frozen.a = 2;                             // error
```

```text tab="tsc output"
example.ts(11,8): error TS2540: Cannot assign to 'apiUrl' because it is a read-only property.
example.ts(14,5): error TS2339: Property 'push' does not exist on type 'readonly number[]'.
example.ts(16,8): error TS2540: Cannot assign to 'a' because it is a read-only property.
```

`readonly` is checked only at compile time and disappears from the JavaScript, while `Object.freeze()` really blocks changes at runtime; both are shallow. `const` protects a **variable** from reassignment; `readonly` protects a **property**.

## Interview Questions {#interview-questions}

#### What is an optional property?

**An optional property** is a property marked with `?` (`email?: string`) that an object may leave out; its type automatically includes `undefined`, so TypeScript forces you to check it before using it.

Explained above: [Optional Properties](#optional-properties)

#### What is a readonly property? Can you make object properties immutable?

**A `readonly` property can be set when the object is created but cannot be reassigned afterwards; TypeScript reports any assignment as a compile-time error, but `readonly` is not enforced at runtime and is shallow. `Readonly<T>`, `readonly` arrays and `as const` make whole objects read-only.**

Explained above: [readonly Properties](#readonly-properties)

## References {#references}

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) — TypeScript Handbook (interfaces, optional and readonly properties, extending, intersections), accessed 2026-11-23
- [TypeScript 3.4: const assertions](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html) — TypeScript release notes, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
