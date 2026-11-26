---
description: JavaScript notes on Searching, Extracting and Changing Strings: slice(), substring() and substr(), Searching, Replacing, Splitting and Joining Strings.
updated: 2026-11-24
layout: concepts
---

### slice(), substring() and substr() {#slice-substring-and-substr}

**All three extract part of a string:** `slice(start, end)` accepts negative indexes (counted from the end); `substring(start, end)` treats negative values as `0` and swaps the arguments if `start > end`; `substr(start, length)` takes a **length** instead of an end index and is deprecated.

```js tab
const str = "JavaScript";
console.log(str.slice(4, 10), str.substring(4, 10));
console.log(str.slice(-6), str.substring(-6)); // substring treats negatives as 0
console.log(str.slice(6, 2), str.substring(6, 2)); // substring swaps the arguments
console.log(str.substr(4, 3)); // deprecated: (start, LENGTH)
```

```text tab=Output
Script Script
Script JavaScript
 vaSc
Scr
```

(The empty result of `str.slice(6, 2)` is why the third output line starts with a space.)

### Searching, Replacing, Splitting and Joining Strings {#searching-replacing-splitting-and-joining-strings}

**Use `includes`, `startsWith`, `endsWith` and `indexOf` to search; `replace` (first match, or all matches with a `/g` regular expression) and `replaceAll` to replace; and `split` and `join` to convert between strings and arrays.**

```js tab
const email = "rahim@example.com";
console.log(
  email.includes("@"),
  email.startsWith("rahim"),
  email.endsWith(".com"),
);
console.log(email.indexOf("e"), email.lastIndexOf("e"), email.indexOf("z"));
const text = "red, green, red";
console.log(text.replace("red", "blue"));
console.log(text.replaceAll("red", "blue"), text.replace(/red/g, "blue"));
console.log("a,b,,c".split(","), "abc".split(""), ["x", "y"].join("-"));
console.log("  padded  ".trim() + "|", "7".padStart(3, "0"), "ab".repeat(3));
```

```text tab=Output
true true true
6 12 -1
blue, green, red
blue, green, blue blue, green, blue
[ 'a', 'b', '', 'c' ] [ 'a', 'b', 'c' ] x-y
padded| 007 ababab
```

1. `includes`, `startsWith` and `endsWith` (ES2015) return booleans and are clearer than `indexOf(x) !== -1`.
2. **`replace` with a plain string replaces only the first match** — a common bug. Use `replaceAll` (ES2021) or a regular expression with the `g` flag.
3. `split(",")` keeps empty parts (`'a,b,,c'` gives an empty string between `b` and `c`).

## Interview Questions {#interview-questions}

#### What is the difference between slice(), substring() and substr()?

**All three extract part of a string:** `slice(start, end)` accepts negative indexes (counted from the end); `substring(start, end)` treats negative values as `0` and swaps the arguments if `start > end`; `substr(start, length)` takes a **length** instead of an end index and is deprecated.

Explained above: [slice(), substring() and substr()](#slice-substring-and-substr)

#### How do you search, replace, split and join strings?

**Use `includes`, `startsWith`, `endsWith` and `indexOf` to search; `replace` (first match, or all matches with a `/g` regular expression) and `replaceAll` to replace; and `split` and `join` to convert between strings and arrays.**

Explained above: [Searching, Replacing, Splitting and Joining Strings](#searching-replacing-splitting-and-joining-strings)

## References {#references}

- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) — MDN Web Docs, accessed 2026-11-23
- [String.prototype.substr()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substr) — MDN Web Docs (deprecated), accessed 2026-11-23
- [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions) and [RegExp.prototype.lastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
