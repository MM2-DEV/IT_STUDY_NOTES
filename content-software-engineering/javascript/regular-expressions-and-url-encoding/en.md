---
description: JavaScript notes on Regular Expressions and URL Encoding: Regular Expressions, test() and exec(), encodeURI vs encodeURIComponent.
updated: 2026-11-24
layout: concepts
---

### Regular Expressions, test() and exec() {#regular-expressions-test-and-exec}

**A regular expression (regex)** is a pattern used to match, search and replace text, written as `/pattern/flags` or created with `new RegExp("pattern", "flags")`; **`regex.test(str)`** returns only `true` or `false`, while **`regex.exec(str)`** returns the match details — the matched text, the captured groups and the index — or `null`.

```js tab
const phone = /^01[3-9]\d{8}$/; // a Bangladeshi mobile number
console.log(phone.test("01712345678"), phone.test("0171234567"));
const date = /(\d{4})-(\d{2})-(\d{2})/;
const m = date.exec("Joined on 2026-11-23.");
console.log(m[0], m[1], m.index);
const named = "2026-11-23".match(/(?<year>\d{4})-(?<month>\d{2})/);
console.log(named.groups.year, named.groups.month);
console.log("Price: 120, Tax: 18, Total: 138".match(/\d+/g));
for (const match of "a1 b2 c3".matchAll(/([a-z])(\d)/g)) {
  console.log(match[1], match[2], match.index);
}
console.log("Hello World".replace(/o/gi, "0"), /hello/i.test("HELLO"));
```

```text tab=Output
true false
2026-11-23 2026 10
2026 11
[ '120', '18', '138' ]
a 1 0
b 2 3
c 3 6
Hell0 W0rld true
```

**Common pattern parts:** `^` start, `$` end, `\d` a digit, `\w` a word character, `\s` whitespace, `.` any character, `[3-9]` a range, `{8}` exactly 8 times, `+` one or more, `*` zero or more, `?` optional, `( )` a capturing group, `(?<name> )` a named group.

**Common flags:** `g` (global: all matches), `i` (ignore case), `m` (multiline `^` and `$`), `s` (`.` also matches new lines), `u` (Unicode), `y` (sticky).

**String methods that take a regex:** `str.match(re)` (with `g`, all matches as an array), `str.matchAll(re)` (an iterator of full match objects with groups — requires `g`), `str.replace(re, …)`, `str.search(re)` (the index) and `str.split(re)`.

**Pitfall — `lastIndex` with the `g` flag:** a global regex remembers where the last match ended, so calling `test` repeatedly on different strings gives surprising results:

```js tab
const re = /a/g;
console.log(re.test("banana"), re.lastIndex);
console.log(re.test("banana"), re.lastIndex);
console.log(re.test("cat"), re.lastIndex); // continues from lastIndex 4: no "a" after it
```

```text tab=Output
true 2
true 4
false 0
```

Do not use the `g` flag for a validation regex that is reused.

### encodeURI vs encodeURIComponent {#encodeuri-vs-encodeuricomponent}

**`encodeURI()`** encodes a complete URL and leaves the characters that have a meaning in a URL (`: / ? & = #`) unchanged; **`encodeURIComponent()`** encodes **one part** of a URL, such as a query value, and also encodes those special characters, so that a value like `"rice & dal"` cannot break the query string.

```js tab
const url = "https://example.com/search?q=rice & dal&page=1";
console.log(encodeURI(url));
const q = "rice & dal";
console.log(`https://example.com/search?q=${encodeURIComponent(q)}`);
console.log(decodeURIComponent("rice%20%26%20dal"));
const params = new URLSearchParams({ q: "rice & dal", page: "1" });
console.log(params.toString());
```

```text tab=Output
https://example.com/search?q=rice%20&%20dal&page=1
https://example.com/search?q=rice%20%26%20dal
rice & dal
q=rice+%26+dal&page=1
```

`encodeURI` left the `&` inside the value unencoded, so the server would read `q=rice ` and a separate parameter ` dal`. **Best practice:** build query strings with `URLSearchParams` (or the `URL` class), which encodes each value correctly.

## Interview Questions {#interview-questions}

#### What is a regular expression? What is the difference between test() and exec()?

**A regular expression (regex)** is a pattern used to match, search and replace text, written as `/pattern/flags` or created with `new RegExp("pattern", "flags")`; **`regex.test(str)`** returns only `true` or `false`, while **`regex.exec(str)`** returns the match details — the matched text, the captured groups and the index — or `null`.

Explained above: [Regular Expressions, test() and exec()](#regular-expressions-test-and-exec)

#### How do you encode a URL? What is the difference between encodeURI and encodeURIComponent?

**`encodeURI()`** encodes a complete URL and leaves the characters that have a meaning in a URL (`: / ? & = #`) unchanged; **`encodeURIComponent()`** encodes **one part** of a URL, such as a query value, and also encodes those special characters, so that a value like `"rice & dal"` cannot break the query string.

Explained above: [encodeURI vs encodeURIComponent](#encodeuri-vs-encodeuricomponent)

## References {#references}

- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) — MDN Web Docs, accessed 2026-11-23
- [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions) and [RegExp.prototype.lastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex) — MDN Web Docs, accessed 2026-11-23
- [encodeURIComponent()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent) and [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
