---
description: TypeScript notes on Type-Safe Logic and Type-Level Tasks: Discriminated Union with Exhaustive Checking, Custom Type Guard, IsString and Return-Type Conditional Types.
updated: 2026-11-24
layout: concepts
---

### Discriminated Union with Exhaustive Checking {#discriminated-union-with-exhaustive-checking}

**Give each member of the union a common literal property (the discriminant), `switch` on it so that TypeScript narrows each case, and end with a `default` branch that assigns the value to `never` — the compiler then reports any member that is not handled.**

```ts tab
type Message =
  | { type: "email"; to: string; subject: string }
  | { type: "sms"; phone: string; text: string }
  | { type: "push"; deviceId: string };

function assertNever(x: never): never {
  throw new Error(`Unexpected: ${JSON.stringify(x)}`);
}
function send(n: Message): string {
  switch (n.type) {
    case "email":
      return `Email to ${n.to}: ${n.subject}`;
    case "sms":
      return `SMS to ${n.phone}: ${n.text}`;
    case "push":
      return `Push to device ${n.deviceId}`;
    default:
      return assertNever(n);
  }
}
console.log(send({ type: "sms", phone: "01711000000", text: "Your OTP is 4821" }));
console.log(send({ type: "push", deviceId: "dev-9" }));
```

```text tab=Output
SMS to 01711000000: Your OTP is 4821
Push to device dev-9
```

If a `"whatsapp"` member is added to the union without a `case`, the `assertNever(n)` line becomes a compile error (shown on [Exhaustiveness Checking](/software-engineering/typescript/exhaustiveness-checking)).

### Custom Type Guard {#custom-type-guard}

**Write a function that returns `value is Type`, check at runtime everything that type requires, and return a boolean; when it returns `true`, the caller's value is narrowed to that type.**

```ts tab
interface Admin {
  role: "admin";
  permissions: string[];
}
interface Customer {
  role: "customer";
  loyaltyPoints: number;
}
type Account = Admin | Customer;

function isAdmin(account: Account): account is Admin {
  return account.role === "admin";
}
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((v) => typeof v === "string");
}
const accounts: Account[] = [
  { role: "admin", permissions: ["delete"] },
  { role: "customer", loyaltyPoints: 120 },
];
const admins = accounts.filter(isAdmin);                  // Admin[]
console.log(admins.map((a) => a.permissions.join("|")));
const data: unknown = JSON.parse('["a", "b"]');
if (isStringArray(data)) console.log(data.map((s) => s.toUpperCase()));
```

```text tab=Output
[ 'delete' ]
[ 'A', 'B' ]
```

### IsString and Return-Type Conditional Types {#isstring-and-return-type-conditional-types}

**A conditional type uses `T extends string ? true : false`; to extract a return type, match the function type against a pattern and capture the return part with `infer`: `T extends (...args: any[]) => infer R ? R : never` (the built-in `ReturnType` does the same).**

```ts tab
type IsString<T> = T extends string ? true : false;
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

const t1: IsString<"hello"> = true;
const t2: IsString<number> = false;
function login(user: string) {
  return {
    token: "abc",
    user,
    expiresIn: 3600,
  };
}
type LoginResult = MyReturnType<typeof login>;            // { token: string; user: string; expiresIn: number }
const r: LoginResult = {
  token: "xyz",
  user: "Rahim",
  expiresIn: 60,
};
console.log(t1, t2, r.expiresIn);
```

```text tab=Output
true false 60
```

```ts tab="Code with errors"
type IsString<T> = T extends string ? true : false;
const wrong: IsString<number> = true;
```

```text tab="tsc output"
example.ts(2,7): error TS2322: Type 'true' is not assignable to type 'false'.
```

## Interview Questions {#interview-questions}

#### Create a type-safe function using a discriminated union, with exhaustive checking.

**Give each member of the union a common literal property (the discriminant), `switch` on it so that TypeScript narrows each case, and end with a `default` branch that assigns the value to `never` — the compiler then reports any member that is not handled.**

Explained above: [Discriminated Union with Exhaustive Checking](#discriminated-union-with-exhaustive-checking)

#### Write a custom type guard.

**Write a function that returns `value is Type`, check at runtime everything that type requires, and return a boolean; when it returns `true`, the caller's value is narrowed to that type.**

Explained above: [Custom Type Guard](#custom-type-guard)

#### Create a conditional type that checks whether a type is a string, and a type that extracts a function's return type.

**A conditional type uses `T extends string ? true : false`; to extract a return type, match the function type against a pattern and capture the return part with `infer`: `T extends (...args: any[]) => infer R ? R : never` (the built-in `ReturnType` does the same).**

Explained above: [IsString and Return-Type Conditional Types](#isstring-and-return-type-conditional-types)

## References {#references}

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — TypeScript Handbook (type predicates, discriminated unions, exhaustiveness), accessed 2026-11-23
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) — TypeScript Handbook, accessed 2026-11-23
- [Everyday Types: Literal Types and Literal Inference](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference) — TypeScript Handbook, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
