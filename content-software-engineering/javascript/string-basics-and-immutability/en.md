---
description: JavaScript notes on String Basics and Immutability: String Immutability.
updated: 2026-11-24
layout: concepts
---

### String Immutability {#string-immutability}

**No: strings are immutable primitive values; no operation can change a string in place — every string method (`toUpperCase`, `replace`, `slice`, `trim`) returns a new string, and assigning to an index such as `s[0] = "H"` is silently ignored (or throws in strict mode).**

```js tab
let s = "hello";
s[0] = "H"; // ignored: strings are immutable
console.log(s);
const upper = s.toUpperCase(); // methods return a NEW string
console.log(s, upper);
s = "H" + s.slice(1); // build a new string and reassign the variable
console.log(s, s.at(-1), s.length);
let built = "";
for (const w of ["a", "b", "c"]) built += w; // each += creates a new string
console.log(built, ["a", "b", "c"].join(""));
```

```text tab=Output
hello
hello HELLO
Hello o 5
abc abc
```

1. To "change" a string, build a new one and reassign the variable (a variable declared with `let` can point to a new string).
2. Characters are read with `s[i]`, `s.charAt(i)` or `s.at(i)`; `at` accepts negative indexes (`s.at(-1)` is the last character).

## Interview Questions {#interview-questions}

#### Are strings mutable in JavaScript?

**No: strings are immutable primitive values; no operation can change a string in place — every string method (`toUpperCase`, `replace`, `slice`, `trim`) returns a new string, and assigning to an index such as `s[0] = "H"` is silently ignored (or throws in strict mode).**

Explained above: [String Immutability](#string-immutability)

## References {#references}

- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
