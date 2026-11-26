---
description: JavaScript notes on Destructuring, Optional Chaining and Nullish Coalescing: Destructuring, Optional Chaining, Nullish Coalescing (??) vs ||.
updated: 2026-11-24
layout: concepts
---

### Destructuring {#destructuring}

**Destructuring** (ES2015) is a syntax that unpacks values from arrays, or properties from objects, into separate variables in one statement; it supports default values, renaming, nested patterns, skipping and rest elements.

```js tab
const user = { id: 7, name: "Rahim", address: { city: "Dhaka" } };
// nested, default, rename
const {
  name,
  address: { city },
  role = "viewer",
  id: userId,
} = user;
console.log(name, city, role, userId);

const [first, , third = "none", ...others] = ["a", "b", undefined, "d", "e"]; // skip, default, rest
console.log(first, third, others);

let x = 1,
  y = 2;
[x, y] = [y, x]; // swap without a temporary variable
console.log(x, y);

// in parameters
function show({ title, count = 0 }) {
  return `${title}: ${count}`;
}
console.log(show({ title: "Items" }));
const [state, setState] = [0, () => {}]; // the shape used by React's useState
console.log(state, typeof setState);
```

```text tab=Output
Rahim Dhaka viewer 7
a none [ 'd', 'e' ]
2 1
Items: 0
0 function
```

1. **Object destructuring** matches by **property name**; `id: userId` renames, and `role = "viewer"` gives a default when the value is `undefined`.
2. **Array destructuring** matches by **position**; an empty slot (`, ,`) skips an element.
3. **Nested destructuring** (`address: { city }`) creates only `city`, not `address`.
4. **Swapping:** `[x, y] = [y, x]`.
5. **Pitfall:** destructuring `null` or `undefined` throws a `TypeError`; give the parameter a default: `function f({ a } = {})`.

### Optional Chaining {#optional-chaining}

**Optional chaining (`?.`, ES2020)** reads a property, calls a method or accesses an index only if the value before it is not `null` or `undefined`; otherwise the whole expression stops and returns `undefined` instead of throwing a `TypeError`.

```js tab
const user = {
  profile: { name: "Rahim" },
  getRole() {
    return "admin";
  },
};
const guest = {};
console.log(user.profile?.name, guest.profile?.name);
try {
  guest.profile.name;
} catch (e) {
  console.log(e.constructor.name + ": " + e.message);
}
console.log(user.getRole?.(), guest.getRole?.()); // call only if the method exists
const list = null;
console.log(list?.[0]); // index access
console.log(guest.profile?.name ?? "Anonymous"); // combine with ??
```

```text tab=Output
Rahim undefined
TypeError: Cannot read properties of undefined (reading 'name')
admin undefined
undefined
Anonymous
```

The three forms are `obj?.prop`, `obj?.[expr]` and `fn?.()`. It is ideal for API data where nested fields may be missing. **Pitfall:** do not overuse it — if a value must exist, a missing value is a bug that should throw, not be hidden; and `?.` cannot be used on the left side of an assignment.

### Nullish Coalescing (??) vs || {#nullish-coalescing-nullish-vs-or}

**The nullish coalescing operator `??` (ES2020)** returns its right side only when the left side is `null` or `undefined`; **`||`** returns its right side when the left side is any falsy value, including `0`, `""` and `false`, which are often valid values.

```js tab
const settings = { volume: 0, title: "", retries: null };
console.log(settings.volume || 50, settings.volume ?? 50);
console.log(settings.title || "Untitled", settings.title ?? "Untitled");
console.log(settings.retries || 3, settings.retries ?? 3);
let timeout;
timeout ??= 5000; // assign only if null or undefined
console.log(timeout);
```

```text tab=Output
50 0
Untitled
3 3
5000
```

| Basis | `\|\|` (logical OR) | `??` (nullish coalescing) |
| --- | --- | --- |
| Uses the right side when | `\|\|` uses the right side for any falsy value: `false`, `0`, `""`, `NaN`, `null` or `undefined`. | `??` uses the right side only for `null` or `undefined`. |
| `0 \|\| 50` vs `0 ?? 50` | `0 \|\| 50` gives `50`, losing a valid zero. | `0 ?? 50` gives `0`, keeping the zero. |

The assignment forms are `a ||= b`, `a &&= b` and `a ??= b` (ES2021). The second line of the output shows an empty title kept by `??`.

## Interview Questions {#interview-questions}

#### What is destructuring?

**Destructuring** (ES2015) is a syntax that unpacks values from arrays, or properties from objects, into separate variables in one statement; it supports default values, renaming, nested patterns, skipping and rest elements.

Explained above: [Destructuring](#destructuring)

#### What is optional chaining?

**Optional chaining (`?.`, ES2020)** reads a property, calls a method or accesses an index only if the value before it is not `null` or `undefined`; otherwise the whole expression stops and returns `undefined` instead of throwing a `TypeError`.

Explained above: [Optional Chaining](#optional-chaining)

#### What is the nullish coalescing operator? What is the difference between || and ??

**The nullish coalescing operator `??` (ES2020)** returns its right side only when the left side is `null` or `undefined`; **`||`** returns its right side when the left side is any falsy value, including `0`, `""` and `false`, which are often valid values.

Explained above: [Nullish Coalescing (??) vs ||](#nullish-coalescing-nullish-vs-or)

## References {#references}

- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring), [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining) and [Nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
