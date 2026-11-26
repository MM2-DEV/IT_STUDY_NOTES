---
description: TypeScript notes on Compilation and the Type System: Compiling TypeScript, Compile Time vs Runtime, Static Typing, Optional Static Typing, Type Inference, Type Annotations, Strict Mode.
updated: 2026-11-24
layout: concepts
---

### Compiling TypeScript {#compiling-typescript}

**TypeScript is a compiled (more exactly, transpiled) language:** the TypeScript compiler checks the types and converts the code into JavaScript, which is then run by a JavaScript engine.

1. The compiler (`tsc`) **type-checks** the code and reports errors.
2. It **emits JavaScript**: the type annotations are removed, and newer syntax is converted if the `target` is older.
3. The JavaScript engine (V8 in Chrome and Node.js) runs the emitted JavaScript.

So yes, TypeScript must be compiled (or have its types stripped), because no browser runs TypeScript directly. This is called **transpiling**, because the output is another high-level language, not machine code. Note that `tsc` emits JavaScript **even when there are type errors**, unless `noEmitOnError` is set.

### Compile Time vs Runtime {#compile-time-vs-runtime}

**Compile time** is when the TypeScript compiler checks types and produces JavaScript; **runtime** is when that JavaScript actually executes. TypeScript's types exist **only at compile time** — they are erased, so they cannot protect the program from wrong data at runtime.

```ts tab
type Product = { id: number; price: number };
const raw = '{"id": 1, "price": "500"}';
const product = JSON.parse(raw) as Product;
console.log(typeof product.price);
console.log(product.price + 100);
```

```text tab=Output
string
500100
```

The type said `price` is a number, the compiler accepted it, but at runtime the API sent a string, so `+` joined the strings.

**Follow-up:** "How do you get runtime safety?" — Validate data at the boundaries (API responses, form input, `JSON.parse`) with a schema library such as Zod, and infer the type from the schema.

### Static Typing {#static-typing}

**Static typing** means that the type of every variable, parameter and return value is known and checked **before** the program runs, instead of being discovered while it runs (dynamic typing).

In JavaScript (dynamic typing) `let x = 5; x = "five";` is fine, and a mistake shows up only when the code runs. In TypeScript (static typing) the type of `x` is fixed as `number`, and assigning a string is an error in the editor. Static typing gives earlier error detection, better tooling and clearer code.

### Optional Static Typing {#optional-static-typing}

**No: TypeScript is optionally (gradually) statically typed.** Type annotations are optional, types can be inferred, and the `any` type switches type checking off, so how strict it is depends on the code and the compiler options.

1. You may leave out annotations; the compiler then **infers** the type.
2. You may use `any` to opt out of checking for a value.
3. Compiler options control the strictness: with `strict: true` the checks are much stronger (for example, `noImplicitAny` and `strictNullChecks`).

### Type Inference {#type-inference}

**Type inference** is TypeScript's ability to work out the type of a variable, return value or expression automatically from its value, so that you do not have to write the type yourself.

```ts tab
let city = "Dhaka";          // inferred: string
const port = 3000;           // inferred: 3000 (a literal type)
const scores = [90, 85, 77]; // inferred: number[]
function double(n: number) { // return type inferred: number
  return n * 2;
}
console.log(typeof city, port, scores.length, double(21));
city = 42;
```

```text tab=Output
string 3000 3 42
```

```text tab="tsc output"
infer.ts(8,1): error TS2322: Type 'number' is not assignable to type 'string'.
```

Notice that `let city` is inferred as `string` (it may change), but `const port` is inferred as the **literal type** `3000` (it can never change). This is called **widening**: a `let` widens the literal to its base type.

**Best practice:** let TypeScript infer local variables; write annotations on function parameters, on exported functions' return types, and where inference would give a type that is too wide.

### Type Annotations {#type-annotations}

**A type annotation** is a type written explicitly after a variable, parameter or function, using a colon (`: type`), to tell TypeScript what type the value must have.

```ts tab
let userName: string = "Karim";
let age: number = 28;
let isAdmin: boolean = false;
let tags: string[] = ["admin", "editor"];
let id: number | string = 101;
id = "A-101";
console.log(userName, age, isAdmin, tags, id);
```

```text tab=Output
Karim 28 false [ 'admin', 'editor' ] A-101
```

The syntax is `let name: Type = value;`. Parameters are annotated the same way, and the return type is written after the parameter list: `function f(a: number): string { … }`.

### Strict Mode {#strict-mode}

**Strict mode** is the `"strict": true` compiler option, which turns on a family of stronger type checks — such as `noImplicitAny` and `strictNullChecks` — that catch many more bugs.

`strict: true` enables a family of options together (and any new strict option added in a future version); the most important are:

1. `noImplicitAny`: a parameter or variable whose type cannot be inferred becomes an error instead of silently `any`.
2. `strictNullChecks`: `null` and `undefined` are separate types and cannot be used where a value is expected.
3. `strictPropertyInitialization`: class properties must be initialised in the constructor.
4. `useUnknownInCatchVariables`: the variable in `catch (e)` has type `unknown` instead of `any`.

```ts tab
function add(a, b) {
  return a + b;
}
let title: string = null;
```

```text tab="tsc --strict"
strict-on.ts(1,14): error TS7006: Parameter 'a' implicitly has an 'any' type.
strict-on.ts(1,17): error TS7006: Parameter 'b' implicitly has an 'any' type.
strict-on.ts(4,5): error TS2322: Type 'null' is not assignable to type 'string'.
```

Without `strict`, this file compiles with no errors. **Always enable `strict` in new projects** (Next.js, Vite and `tsc --init` already do).

**Do not confuse** TypeScript's `strict` option with JavaScript's `"use strict"` directive: the first is a set of type checks, the second is a runtime mode of the JavaScript engine (`alwaysStrict` simply adds the directive to the output).

## Interview Questions {#interview-questions}

#### Is TypeScript a compiled or interpreted language? Do we need to compile TypeScript?

**TypeScript is a compiled (more exactly, transpiled) language:** the TypeScript compiler checks the types and converts the code into JavaScript, which is then run by a JavaScript engine.

Explained above: [Compiling TypeScript](#compiling-typescript)

#### What is the difference between compile time and runtime in TypeScript?

**Compile time** is when the TypeScript compiler checks types and produces JavaScript; **runtime** is when that JavaScript actually executes. TypeScript's types exist **only at compile time** — they are erased, so they cannot protect the program from wrong data at runtime.

Explained above: [Compile Time vs Runtime](#compile-time-vs-runtime)

#### What is static typing?

**Static typing** means that the type of every variable, parameter and return value is known and checked **before** the program runs, instead of being discovered while it runs (dynamic typing).

Explained above: [Static Typing](#static-typing)

#### Is TypeScript strictly statically typed?

**No: TypeScript is optionally (gradually) statically typed.** Type annotations are optional, types can be inferred, and the `any` type switches type checking off, so how strict it is depends on the code and the compiler options.

Explained above: [Optional Static Typing](#optional-static-typing)

#### What is type inference?

**Type inference** is TypeScript's ability to work out the type of a variable, return value or expression automatically from its value, so that you do not have to write the type yourself.

Explained above: [Type Inference](#type-inference)

#### What is type annotation? How do you declare an explicitly typed variable?

**A type annotation** is a type written explicitly after a variable, parameter or function, using a colon (`: type`), to tell TypeScript what type the value must have.

Explained above: [Type Annotations](#type-annotations)

#### What is strict mode in TypeScript?

**Strict mode** is the `"strict": true` compiler option, which turns on a family of stronger type checks — such as `noImplicitAny` and `strictNullChecks` — that catch many more bugs.

Explained above: [Strict Mode](#strict-mode)

## References {#references}

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript (official documentation), accessed 2026-11-23
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) — TypeScript Handbook, accessed 2026-11-23
- [strict](https://www.typescriptlang.org/tsconfig/#strict) — TSConfig Reference, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
