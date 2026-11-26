---
description: JavaScript notes on Newer Language Features: BigInt, Proxy.
updated: 2026-11-24
layout: concepts
---

### BigInt {#bigint}

**`BigInt`** (ES2020) is a primitive type for **integers of any size**, written with an `n` suffix (`10n`) or created with `BigInt(value)`; it is used when integers are larger than `Number.MAX_SAFE_INTEGER` (2⁵³ − 1), where `number` loses precision.

```js tab
const big = 2n ** 64n;
console.log(big, typeof big);
console.log(9007199254740993n + 1n, 9007199254740993 + 1);
console.log(7n / 2n); // integer division: the fraction is dropped
try {
  console.log(1n + 1);
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
console.log(1n + BigInt(1), Number(10n) + 1, 10n > 5);
```

```text tab=Output
18446744073709551616n bigint
9007199254740994n 9007199254740992
3n
TypeError: Cannot mix BigInt and other types, use explicit conversions
2n 11 true
```

### Proxy {#proxy}

**A `Proxy`** wraps an object and lets you intercept and customise the basic operations performed on it — reading and writing properties, deleting them, checking `in`, calling a function — by defining handler functions called **traps** (`get`, `set`, `has`, `deleteProperty`, `apply` and others).

```js tab
const user = { name: "Rahim", age: 28 };
const validated = new Proxy(user, {
  get(target, prop) {
    return prop in target ? target[prop] : `No property "${String(prop)}"`;
  },
  set(target, prop, value) {
    if (prop === "age" && (!Number.isInteger(value) || value < 0)) {
      throw new TypeError("Invalid age");
    }
    target[prop] = value;
    return true;
  },
});
console.log(validated.name, validated.email);
validated.age = 30;
try {
  validated.age = -5;
} catch (e) {
  console.log(e.message);
}
console.log(user.age);
```

```text tab=Output
Rahim No property "email"
Invalid age
30
```

**Real-world uses:** validation, default values, logging and debugging property access, read-only views, and **reactivity** — Vue 3 and MobX use proxies to detect state changes and re-render. The `Reflect` API provides the default behaviour of each operation (`Reflect.get(target, prop)`), which traps often call.

## Interview Questions {#interview-questions}

#### What is BigInt, and how is it different from Number?

**`BigInt`** (ES2020) is a primitive type for **integers of any size**, written with an `n` suffix (`10n`) or created with `BigInt(value)`; it is used when integers are larger than `Number.MAX_SAFE_INTEGER` (2⁵³ − 1), where `number` loses precision.

Explained above: [BigInt](#bigint)

#### What is a Proxy?

**A `Proxy`** wraps an object and lets you intercept and customise the basic operations performed on it — reading and writing properties, deleting them, checking `in`, calling a function — by defining handler functions called **traps** (`get`, `set`, `has`, `deleteProperty`, `apply` and others).

Explained above: [Proxy](#proxy)

## References {#references}

- [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) and [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy) — MDN Web Docs, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
