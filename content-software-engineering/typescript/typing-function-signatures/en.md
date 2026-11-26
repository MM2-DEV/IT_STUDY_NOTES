---
description: TypeScript notes on Typing Function Signatures: Parameter and Return Types, Function Types, Async Function Return Types, Union Return Types.
updated: 2026-11-24
layout: concepts
---

### Parameter and Return Types {#parameter-and-return-types}

**Write a type annotation after each parameter (`price: number`) and the return type after the parameter list (`): number`); every parameter must be typed (or inferable from context), while the return type is usually inferred but is worth writing for exported functions so that a wrong return is caught inside the function.**

```ts tab
function total(price: number, qty: number): number {       // function declaration
  return price * qty;
}
const vat = (amount: number): number => amount * 0.15;     // arrow function
const greet = function (name: string): string {             // function expression
  return `Hello, ${name}`;
};
function log(message: string): void {                       // returns nothing useful
  console.log(message);
}
log(`${total(250, 2)} + ${vat(500)} | ${greet("Rahim")}`);
const names = ["Karim", "Nadia"];
names.forEach((n) => log(n.toUpperCase()));                // n is inferred as string (contextual typing)
```

```text tab=Output
500 + 75 | Hello, Rahim
KARIM
NADIA
```

```ts tab="Code with errors"
function total(price: number, qty: number): number {
  return `${price * qty}`;                                  // wrong return type
}
total(250);                                                 // missing argument
// implicit any in strict mode
function add(a, b) {
  return a + b;
}
```

```text tab="tsc output"
example.ts(2,3): error TS2322: Type 'string' is not assignable to type 'number'.
example.ts(4,1): error TS2554: Expected 2 arguments, but got 1.
example.ts(6,14): error TS7006: Parameter 'a' implicitly has an 'any' type.
example.ts(6,17): error TS7006: Parameter 'b' implicitly has an 'any' type.
```

**Contextual typing:** an anonymous callback passed to a typed function (`forEach`, `map`, an event handler) gets its parameter types from the context, so `n` above did not need an annotation.

### Function Types {#function-types}

**A function type** describes the parameters and the return type of a function without its body, written as `(a: Type, b: Type) => ReturnType`; it is used to type variables that hold functions, callback parameters and object properties that are functions.

```ts tab
type MathOp = (a: number, b: number) => number;
const add: MathOp = (a, b) => a + b;            // parameter types come from MathOp
const multiply: MathOp = (x, y) => x * y;        // parameter names do not have to match
const ops: Record<string, MathOp> = { add, multiply };
function apply(op: MathOp, a: number, b: number): number {
  return op(a, b);
}
console.log(apply(ops.add, 2, 3), apply(ops.multiply, 2, 3));
interface Calculator {
  compute: MathOp;                                // a function as an object property
  name: string;
}
const calc: Calculator = { name: "basic", compute: (a, b) => a - b };
console.log(calc.name, calc.compute(10, 4));
```

```text tab=Output
5 6
basic 6
```

A function type can also be written as an interface with a call signature (see [Interfaces and Type Aliases](/software-engineering/typescript/interfaces-and-type-aliases)).

### Async Function Return Types {#async-function-return-types}

**An `async` function always returns a promise, so its return type is written as `Promise<T>`, where `T` is the type of the value it resolves with; inside it, `await` on a `Promise<T>` gives a value of type `T`.**

```ts tab
interface User {
  id: number;
  name: string;
}
async function fetchUser(id: number): Promise<User> {
  await new Promise((r) => setTimeout(r, 10));           // pretend network delay
  return { id, name: "Rahim" };                           // the T in Promise<T>
}
async function deleteUser(id: number): Promise<void> {   // resolves with no value
  await new Promise((r) => setTimeout(r, 10));
}
async function main() {
  const user = await fetchUser(7);                         // user: User
  await deleteUser(7);
  console.log(user.name.toUpperCase());
  const users = await Promise.all([fetchUser(1), fetchUser(2)]);   // users: User[]
  console.log(users.length);
}
main();
```

```text tab=Output
RAHIM
2
```

```ts tab="Code with errors"
async function getCount(): number {        // wrong: an async function returns a Promise
  return 5;
}
```

```text tab="tsc output"
example.ts(1,28): error TS1064: The return type of an async function or method must be the global Promise<T> type. Did you mean to write 'Promise<number>'?
```

**Note:** writing `Promise<User>` does **not** check the server's data at runtime — `fetch(...).json()` returns `any`. Validate API responses (for example with Zod) and derive the type from the schema (see [Typing Data from APIs](/software-engineering/typescript/typing-data-from-apis)).

### Union Return Types {#union-return-types}

**Yes: declare the return type as a union, such as `string | number` or `User | null`; the caller must then narrow the result before using it. For results that can be success or failure, a discriminated union is clearer than unrelated types.**

```ts tab
function parseAge(input: string): number | null {          // a value or "nothing"
  const n = Number(input);
  return Number.isInteger(n) && n >= 0 ? n : null;
}
type Result<T> = { ok: true; value: T } | { ok: false; error: string };   // success or failure
function safeDivide(a: number, b: number): Result<number> {
  return b === 0 ? { ok: false, error: "Division by zero" } : { ok: true, value: a / b };
}
const age = parseAge("31");
console.log(age === null ? "invalid" : age + 1);
const r = safeDivide(10, 0);
console.log(r.ok ? r.value : r.error);
```

```text tab=Output
32
Division by zero
```

To return **several values at once**, return a tuple (`[string, number]`) or an object.

## Interview Questions {#interview-questions}

#### How do you type a function's parameters and return value?

**Write a type annotation after each parameter (`price: number`) and the return type after the parameter list (`): number`); every parameter must be typed (or inferable from context), while the return type is usually inferred but is worth writing for exported functions so that a wrong return is caught inside the function.**

Explained above: [Parameter and Return Types](#parameter-and-return-types)

#### What is a function type?

**A function type** describes the parameters and the return type of a function without its body, written as `(a: Type, b: Type) => ReturnType`; it is used to type variables that hold functions, callback parameters and object properties that are functions.

Explained above: [Function Types](#function-types)

#### How do you type an async function's return value?

**An `async` function always returns a promise, so its return type is written as `Promise<T>`, where `T` is the type of the value it resolves with; inside it, `await` on a `Promise<T>` gives a value of type `T`.**

Explained above: [Async Function Return Types](#async-function-return-types)

#### Can a function return multiple types?

**Yes: declare the return type as a union, such as `string | number` or `User | null`; the caller must then narrow the result before using it. For results that can be success or failure, a discriminated union is clearer than unrelated types.**

Explained above: [Union Return Types](#union-return-types)

## References {#references}

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) — TypeScript Handbook (function types, optional parameters, overloads, rest parameters, void, generic functions and constraints), accessed 2026-11-23
- [Do's and Don'ts: Callback Types](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html) — TypeScript Handbook, accessed 2026-11-23
- [Everyday Types: Functions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions) — TypeScript Handbook (contextual typing), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
