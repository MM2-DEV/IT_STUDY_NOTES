---
description: TypeScript notes on Callbacks and Overloads: Callback Parameters, Function Overloading.
updated: 2026-11-24
layout: concepts
---

### Callback Parameters {#callback-parameters}

**Type a callback parameter with a function type that lists the arguments the callback will receive and what it should return — for example `(error: Error | null, data?: string) => void`; use `void` as the return type when the caller ignores the callback's result.**

```ts tab
type Callback<T> = (error: Error | null, data?: T) => void;
function readConfig(path: string, done: Callback<{ port: number }>): void {
  setTimeout(() => {
    if (!path.endsWith(".json")) return done(new Error("Not a JSON file"));
    done(null, { port: 8080 });
  }, 10);
}
readConfig("app.json", (err, config) => {
  if (err) return console.log("error:", err.message);
  console.log("port:", config?.port);
});
readConfig("app.txt", (err) => {
  console.log("error:", err?.message);
});

function onEach(items: string[], fn: (item: string, index: number) => void) {
  items.forEach(fn);
}
// a callback may use fewer parameters
onEach(["a", "b"], (item) => {
  console.log(item);
});
```

```text tab=Output
a
b
port: 8080
error: Not a JSON file
```

**Why `void` and not `any` for ignored results:** the TypeScript "Do's and Don'ts" guide marks `fn(callback: () => any)` as wrong, because `any` turns off checking of whatever the callback returns. With `() => void`, any function can be passed, and the result cannot be used by mistake. A callback may also take **fewer** parameters than the type lists, so do not make callback parameters optional just for that.

### Function Overloading {#function-overloading}

**Yes: function overloading in TypeScript means writing several call signatures (overloads) for one function, followed by a single implementation whose signature is compatible with all of them; callers see only the overloads, so each combination of argument types can have its own precise return type.**

```ts tab
function format(value: number): string;                         // overload 1
function format(value: Date): string;                           // overload 2
function format(value: string[], separator?: string): string;   // overload 3
function format(value: number | Date | string[], separator = ", "): string {   // implementation
  if (typeof value === "number") return value.toLocaleString("en-US");
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value.join(separator);
}
console.log(format(1234567), "|", format(new Date("2026-11-23")), "|", format(["a", "b"], " / "));

function getItem(id: number): { id: number };                   // return type depends on the argument
function getItem(ids: number[]): { id: number }[];
function getItem(arg: number | number[]) {
  return Array.isArray(arg) ? arg.map((id) => ({ id })) : { id: arg };
}
const one = getItem(1);            // typed as { id: number }
const many = getItem([1, 2]);      // typed as { id: number }[]
console.log(one.id, many.length);
```

```text tab=Output
1,234,567 | 2026-11-23 | a / b
1 2
```

```ts tab="Code with errors"
function format(value: number): string;
function format(value: Date): string;
function format(value: number | Date): string {
  return String(value);
}
format("hello");                   // matches no overload
```

```text tab="tsc output"
example.ts(6,8): error TS2769: No overload matches this call.
  Overload 1 of 2, '(value: number): string', gave the following error.
    Argument of type 'string' is not assignable to parameter of type 'number'.
  Overload 2 of 2, '(value: Date): string', gave the following error.
    Argument of type 'string' is not assignable to parameter of type 'Date'.
```

1. Only the **overload signatures** are visible to callers; the implementation signature is hidden.
2. JavaScript has no real overloading: there is still **one** function at runtime, and it must check the argument types itself.
3. **Prefer a union parameter** when the return type is the same for every input; use overloads only when the **return type depends on the arguments** (as with `getItem`).

## Interview Questions {#interview-questions}

#### How do you type a callback function parameter?

**Type a callback parameter with a function type that lists the arguments the callback will receive and what it should return — for example `(error: Error | null, data?: string) => void`; use `void` as the return type when the caller ignores the callback's result.**

Explained above: [Callback Parameters](#callback-parameters)

#### What is function overloading? Does TypeScript support it?

**Yes: function overloading in TypeScript means writing several call signatures (overloads) for one function, followed by a single implementation whose signature is compatible with all of them; callers see only the overloads, so each combination of argument types can have its own precise return type.**

Explained above: [Function Overloading](#function-overloading)

## References {#references}

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) — TypeScript Handbook (function types, optional parameters, overloads, rest parameters, void, generic functions and constraints), accessed 2026-11-23
- [Do's and Don'ts: Callback Types](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html) — TypeScript Handbook, accessed 2026-11-23
- [Everyday Types: Functions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions) — TypeScript Handbook (contextual typing), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
