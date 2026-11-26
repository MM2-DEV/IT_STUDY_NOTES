---
description: TypeScript notes on Generic Basics: Generics, Generics vs any, Generic Interfaces, Classes and Arrays.
updated: 2026-11-24
layout: concepts
---

### Generics {#generics}

**Generics** let you write a function, interface or class that works with many types while keeping type safety, by using a **type parameter** (such as `<T>`) as a placeholder that is filled with a real type when the code is used; the relationship between the input and output types is preserved, so no type information is lost.

```ts tab
function firstItem<T>(items: T[]): T | undefined {      // T is a type parameter
  return items[0];
}
const n = firstItem([10, 20, 30]);           // T = number  -> n: number | undefined
const s = firstItem(["a", "b"]);             // T = string  -> s: string | undefined
const u = firstItem<{ id: number }>([{ id: 7 }]);   // T given explicitly
console.log(n?.toFixed(1), s?.toUpperCase(), u?.id);

function wrap<T>(value: T): { value: T; at: string } {
  return { value, at: "2026-11-23" };
}
const w = wrap(true);                        // { value: boolean; at: string }
console.log(w.value, typeof w.value);
```

```text tab=Output
10.0 A 7
true boolean
```

**Why we use generics:**

1. **Reuse without losing types:** one `firstItem` works for numbers, strings and objects, and the result has the correct type each time.
2. **Type safety:** the compiler checks that the types fit together (an array of `T` returns a `T`).
3. **Better editor support:** autocompletion knows the exact type of the result.

TypeScript usually **infers** `T` from the arguments; you write it explicitly (`firstItem<User>(…)`) only when it cannot be inferred, for example for an empty array.

### Generics vs any {#generics-vs-any}

**`any` turns off type checking, so the type of the input is forgotten and the result is also `any`; a generic type parameter remembers the actual type the function was called with and carries it to the result, so the compiler keeps checking.**

```ts tab="Code with errors"
function identityAny(value: any): any {
  return value;
}
function identity<T>(value: T): T {
  return value;
}
const a = identityAny("hello");
const b = identity("hello");
a.toFixed(2);                 // no error: a is any (crashes at runtime)
b.toFixed(2);                 // error: b is string
```

```text tab="tsc output"
example.ts(10,3): error TS2551: Property 'toFixed' does not exist on type '"hello"'. Did you mean 'fixed'?
```

### Generic Interfaces, Classes and Arrays {#generic-interfaces-classes-and-arrays}

**A generic interface or type alias has type parameters so that one definition describes many related shapes (`ApiResponse<User>`, `Page<Product>`); a generic class uses type parameters for its properties and methods, so that one class (such as a typed stack or cache) works safely with any element type. Arrays are generic too: `number[]` is the same as `Array<number>`.**

```ts tab
interface Page<T> {                        // a generic interface
  items: T[];
  page: number;
  total: number;
}
const products: Page<{ name: string; price: number }> = {
  items: [{ name: "Pen", price: 20 }],
  page: 1,
  total: 1,
};

class Stack<T> {                           // a generic class
  private items: T[] = [];
  push(item: T): void {
    this.items.push(item);
  }
  pop(): T | undefined {
    return this.items.pop();
  }
  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }
  get size(): number {
    return this.items.length;
  }
}
const visited = new Stack<string>();
visited.push("/home");
visited.push("/products");
console.log(visited.pop(), visited.peek(), visited.size);

const scores: Array<number> = [90, 85];    // Array<T> is a generic interface
const lookup = new Map<string, number>([["math", 90]]);
console.log(products.items[0].name, scores.length, lookup.get("math"));
```

```text tab=Output
/products /home 1
Pen 2 90
```

```ts tab="Code with errors"
class Stack<T> {
  private items: T[] = [];
  push(item: T): void {
    this.items.push(item);
  }
}
const visited = new Stack<string>();
visited.push(42);
```

```text tab="tsc output"
example.ts(8,14): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

## Interview Questions {#interview-questions}

#### What are generics, and why do we use them?

**Generics** let you write a function, interface or class that works with many types while keeping type safety, by using a **type parameter** (such as `<T>`) as a placeholder that is filled with a real type when the code is used; the relationship between the input and output types is preserved, so no type information is lost.

Explained above: [Generics](#generics)

#### What is the difference between generics and any?

**`any` turns off type checking, so the type of the input is forgotten and the result is also `any`; a generic type parameter remembers the actual type the function was called with and carries it to the result, so the compiler keeps checking.**

Explained above: [Generics vs any](#generics-vs-any)

#### What are generic interfaces and generic classes? Can generics be used with arrays?

**A generic interface or type alias has type parameters so that one definition describes many related shapes (`ApiResponse<User>`, `Page<Product>`); a generic class uses type parameters for its properties and methods, so that one class (such as a typed stack or cache) works safely with any element type. Arrays are generic too: `number[]` is the same as `Array<number>`.**

Explained above: [Generic Interfaces, Classes and Arrays](#generic-interfaces-classes-and-arrays)

## References {#references}

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) — TypeScript Handbook (function types, optional parameters, overloads, rest parameters, void, generic functions and constraints), accessed 2026-11-23
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — TypeScript Handbook (generic types, classes, constraints, keyof constraints), accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
