---
description: JavaScript notes on Handling Errors: try...catch and finally, throw vs return, Types of Errors, Custom Errors, Errors in Asynchronous Code.
updated: 2026-11-24
layout: concepts
---

### try...catch and finally {#try-catch-and-finally}

**`try...catch`** runs code that may throw an error in the `try` block and, if an error is thrown, passes it to the `catch` block instead of crashing the program; **`finally`** runs after `try` and `catch` in every case — whether an error happened or not, and even after a `return` — so it is used for clean-up.

```js tab
function parseConfig(json) {
  try {
    const config = JSON.parse(json); // may throw
    console.log("parsed:", config.port);
    return config;
  } catch (err) {
    console.log("caught:", err.name, "-", err.message);
    return { port: 3000 }; // a safe default
  } finally {
    console.log("finally: always runs"); // clean-up, even after return
  }
}
parseConfig('{"port": 8080}');
parseConfig("{bad json}");
```

```text tab=Output
parsed: 8080
finally: always runs
caught: SyntaxError - Expected property name or '}' in JSON at position 1 (line 1 column 2)
finally: always runs
```

1. **`try`** contains the risky code (parsing input, calling an API, reading a file).
2. **`catch (err)`** receives the error object; the binding is optional (`catch { … }`) since ES2019.
3. **Only catch what you can handle.** Catching and silently ignoring errors hides bugs; log them or re-throw them.
4. `try...catch` catches only **synchronous** errors and errors from **awaited** promises (see below).

### throw vs return {#throw-vs-return}

**`return`** ends a function normally and gives a value back to its caller; **`throw`** signals an error: it stops the function immediately and keeps unwinding through every caller until a `catch` block handles it, or crashes the program if none does.

```js tab
function divideReturn(a, b) {
  if (b === 0) return null; // the caller must remember to check
  return a / b;
}
function divideThrow(a, b) {
  if (b === 0) throw new RangeError("Division by zero"); // stops this function and all callers
  return a / b;
}
console.log(divideReturn(10, 0));
try {
  console.log(divideThrow(10, 2));
  console.log(divideThrow(10, 0));
  console.log("not reached");
} catch (e) {
  console.log(e.name + ": " + e.message);
}
```

```text tab=Output
null
5
RangeError: Division by zero
```

Always throw an `Error` object (or a subclass), not a string: an `Error` has a `name`, a `message` and a stack trace.

### Types of Errors {#types-of-errors}

**JavaScript has built-in error types for different problems:** `SyntaxError` (invalid code or invalid JSON), `ReferenceError` (an undeclared variable), `TypeError` (an operation on a value of the wrong type, such as calling a non-function or reading a property of `null`), `RangeError` (a number out of its allowed range), and `URIError` (a malformed URI); all of them inherit from `Error`.

```js tab
const tests = [
  () => undefinedVariable, // ReferenceError
  () => null.length, // TypeError
  () => new Array(-1), // RangeError
  () => decodeURIComponent("%"), // URIError
  () => JSON.parse("{"), // SyntaxError (at runtime, from JSON.parse)
];
for (const t of tests) {
  try {
    t();
  } catch (e) {
    console.log(e.name.padEnd(14), e instanceof Error, "|", e.message);
  }
}
```

```text tab=Output
ReferenceError true | undefinedVariable is not defined
TypeError      true | Cannot read properties of null (reading 'length')
RangeError     true | Invalid array length
URIError       true | URI malformed
SyntaxError    true | Expected property name or '}' in JSON at position 1 (line 1 column 2)
```

`TypeError` and `ReferenceError` are the most common in real applications — usually from data that is `undefined` or `null` (use optional chaining and validation).

### Custom Errors {#custom-errors}

**Create a custom error by extending the built-in `Error` class, calling `super(message)`, setting `this.name`, and adding any extra fields you need (such as an HTTP status or a field name); callers can then handle it specifically with `instanceof`.**

```js tab
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
class NotFoundError extends Error {
  constructor(resource, options) {
    super(`${resource} not found`, options); // options.cause keeps the original error
    this.name = "NotFoundError";
    this.status = 404;
  }
}
function register(user) {
  if (!user.email) throw new ValidationError("email", "Email is required");
}
try {
  register({ name: "Rahim" });
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(`${e.name} on ${e.field}: ${e.message}`);
  } else {
    throw e; // re-throw what we cannot handle
  }
}
const err = new NotFoundError("Order 42", {
  cause: new Error("DB returned 0 rows"),
});
console.log(
  err.name,
  err.status,
  err.message,
  "| cause:",
  err.cause.message,
  "|",
  err instanceof Error,
);
```

```text tab=Output
ValidationError on email: Email is required
NotFoundError 404 Order 42 not found | cause: DB returned 0 rows | true
```

**Why custom errors:** different kinds of failures can be handled differently (show a field message for a `ValidationError`, redirect to a 404 page for a `NotFoundError`), and extra data travels with the error. The **`cause`** option (ES2022) wraps a low-level error without losing it.

### Errors in Asynchronous Code {#errors-in-asynchronous-code}

**Handle asynchronous errors where the result arrives: use `.catch()` on a promise chain, or `try...catch` around an `await`; a `try...catch` around code that only *schedules* a callback (such as `setTimeout`) cannot catch errors thrown later inside that callback.**

```js tab
try {
  setTimeout(() => {
    throw new Error("thrown later");
  }, 0);
} catch (e) {
  console.log("never caught here"); // try...catch has already finished
}
process.on("uncaughtException", (e) => {
  console.log("uncaught:", e.message);
});
const fail = () => Promise.reject(new Error("API down"));
fail().catch((e) => {
  console.log("promise .catch:", e.message);
});
(async () => {
  try {
    await fail();
  } catch (e) {
    console.log("await + try/catch:", e.message);
  }
})();
```

```text tab=Output
promise .catch: API down
await + try/catch: API down
uncaught: thrown later
```

1. The `try` block finished long before the timer callback ran, so the error is **uncaught**. Put the `try...catch` **inside** the callback.
2. `await` turns a rejection into a thrown error at that line, so `try...catch` works.
3. **In production**, add global handlers (`window.onerror`, `unhandledrejection`, `process.on("uncaughtException")`) to **log** errors, and send them to a monitoring service such as Sentry, together with the user action and the release version. Use them for reporting — not as a replacement for local handling.

## Interview Questions {#interview-questions}

#### What is the purpose of try...catch and finally?

**`try...catch`** runs code that may throw an error in the `try` block and, if an error is thrown, passes it to the `catch` block instead of crashing the program; **`finally`** runs after `try` and `catch` in every case — whether an error happened or not, and even after a `return` — so it is used for clean-up.

Explained above: [try...catch and finally](#try-catch-and-finally)

#### What is the difference between throw and return?

**`return`** ends a function normally and gives a value back to its caller; **`throw`** signals an error: it stops the function immediately and keeps unwinding through every caller until a `catch` block handles it, or crashes the program if none does.

Explained above: [throw vs return](#throw-vs-return)

#### What types of errors are there in JavaScript?

**JavaScript has built-in error types for different problems:** `SyntaxError` (invalid code or invalid JSON), `ReferenceError` (an undeclared variable), `TypeError` (an operation on a value of the wrong type, such as calling a non-function or reading a property of `null`), `RangeError` (a number out of its allowed range), and `URIError` (a malformed URI); all of them inherit from `Error`.

Explained above: [Types of Errors](#types-of-errors)

#### How do you create a custom error?

**Create a custom error by extending the built-in `Error` class, calling `super(message)`, setting `this.name`, and adding any extra fields you need (such as an HTTP status or a field name); callers can then handle it specifically with `instanceof`.**

Explained above: [Custom Errors](#custom-errors)

#### How do you handle errors in asynchronous code?

**Handle asynchronous errors where the result arrives: use `.catch()` on a promise chain, or `try...catch` around an `await`; a `try...catch` around code that only *schedules* a callback (such as `setTimeout`) cannot catch errors thrown later inside that callback.**

Explained above: [Errors in Asynchronous Code](#errors-in-asynchronous-code)

## References {#references}

- [try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch) and [Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) — MDN Web Docs (error types, custom errors, `cause`), accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
