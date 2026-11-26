---
description: TypeScript notes on Typing Data Shapes: Optional Properties, Partial and Omit on a User Type, Readonly Mapped Types and Record Dictionaries, Generic API Response Interface.
updated: 2026-11-24
layout: concepts
---

### Optional Properties, Partial and Omit on a User Type {#optional-properties-partial-and-omit-on-a-user-type}

**Write the user as an interface with `?` on the optional fields, then derive the other two types with utility types instead of copying the fields: `Partial<User>` makes every property optional, and `Omit<User, "password">` removes one property.**

```ts tab
interface User {
  id: number;
  name: string;
  email?: string;              // optional
  phone?: string;              // optional
  password: string;
}
type UserUpdate = Partial<User>;               // every property optional
type PublicUser = Omit<User, "password">;      // one property removed

const u: User = {
  id: 1,
  name: "Rahim",
  password: "secret",
};
const patch: UserUpdate = { email: "rahim@example.com" };
const publicUser: PublicUser = { id: u.id, name: u.name };
console.log({ ...u, ...patch }.email, Object.keys(publicUser));
```

```text tab=Output
rahim@example.com [ 'id', 'name' ]
```

```ts tab="Code with errors"
interface User {
  id: number;
  name: string;
  email?: string;
  password: string;
}
type PublicUser = Omit<User, "password">;
const leak: PublicUser = {
  id: 1,
  name: "Rahim",
  password: "secret",
};
```

```text tab="tsc output"
example.ts(11,3): error TS2353: Object literal may only specify known properties, and 'password' does not exist in type 'PublicUser'.
```

See [Object-Shaping Utilities](/software-engineering/typescript/object-shaping-utilities) for `Partial`, `Pick` and `Omit`.

### Readonly Mapped Types and Record Dictionaries {#readonly-mapped-types-and-record-dictionaries}

**A mapped type loops over the keys with `[K in keyof T]` and adds the `readonly` modifier to each property; a type-safe dictionary is `Record<K, V>`, where a union of literal keys forces every key to be present and checks every value.**

```ts tab
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };

interface Settings {
  theme: string;
  fontSize: number;
}
const settings: MyReadonly<Settings> = { theme: "dark", fontSize: 14 };

type Lang = "en" | "bn";
const greetings: Record<Lang, string> = { en: "Hello", bn: "নমস্কার" };   // every language required
const stock: Record<string, number> = { pen: 40, book: 12 };              // open-ended keys

console.log(settings.theme, greetings.bn, stock.pen + stock.book);
```

```text tab=Output
dark নমস্কার 52
```

```ts tab="Code with errors"
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
const settings: MyReadonly<{ theme: string }> = { theme: "dark" };
settings.theme = "light";
type Lang = "en" | "bn";
const greetings: Record<Lang, string> = { en: "Hello" };
```

```text tab="tsc output"
example.ts(3,10): error TS2540: Cannot assign to 'theme' because it is a read-only property.
example.ts(5,7): error TS2741: Property 'bn' is missing in type '{ en: string; }' but required in type 'Record<Lang, string>'.
```

### Generic API Response Interface {#generic-api-response-interface}

**Define one generic envelope, `ApiResponse<T>`, whose data part is the type parameter `T`; making it a discriminated union on `success` forces callers to check for errors before reading `data`.**

```ts tab
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: { code: number; message: string } };

interface Product {
  id: number;
  name: string;
}

function handle(res: ApiResponse<Product[]>): string {
  return res.success
    ? `${res.data.length} products`
    : `Error ${res.error.code}: ${res.error.message}`;
}
console.log(handle({ success: true, data: [{ id: 1, name: "Pen" }] }));
console.log(handle({ success: false, error: { code: 500, message: "Server error" } }));
```

```text tab=Output
1 products
Error 500: Server error
```

The full version with a generic fetch helper is on [Reusable Generic API Response Type](/software-engineering/typescript/constraints-defaults-and-reuse#reusable-generic-api-response-type).

## Interview Questions {#interview-questions}

#### Create a user type with optional properties, an all-optional version and a version without one property.

**Write the user as an interface with `?` on the optional fields, then derive the other two types with utility types instead of copying the fields: `Partial<User>` makes every property optional, and `Omit<User, "password">` removes one property.**

Explained above: [Optional Properties, Partial and Omit on a User Type](#optional-properties-partial-and-omit-on-a-user-type)

#### Create a mapped type that makes all properties readonly, and a type-safe dictionary with Record.

**A mapped type loops over the keys with `[K in keyof T]` and adds the `readonly` modifier to each property; a type-safe dictionary is `Record<K, V>`, where a union of literal keys forces every key to be present and checks every value.**

Explained above: [Readonly Mapped Types and Record Dictionaries](#readonly-mapped-types-and-record-dictionaries)

#### Create a generic API response interface.

**Define one generic envelope, `ApiResponse<T>`, whose data part is the type parameter `T`; making it a discriminated union on `success` forces callers to check for errors before reading `data`.**

Explained above: [Generic API Response Interface](#generic-api-response-interface)

## References {#references}

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — TypeScript Handbook, accessed 2026-11-23
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Everyday Types: Literal Types and Literal Inference](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
