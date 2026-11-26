---
description: JavaScript notes on call, apply and bind: call(), apply() and bind(), Writing Your Own bind.
updated: 2026-11-24
layout: concepts
---

### call(), apply() and bind() {#call-apply-and-bind-2}

**All three set the value of `this` for a function explicitly.** **`call`** runs the function immediately with the arguments listed one by one; **`apply`** runs it immediately with the arguments given as an array; **`bind`** does not run it but returns a new function with `this` (and optionally some arguments) permanently fixed.

```js tab
function introduce(greeting, punctuation) {
  return `${greeting}, I am ${this.name}${punctuation}`;
}
const rahim = { name: "Rahim" };
console.log(introduce.call(rahim, "Hello", "!")); // arguments one by one, runs now
console.log(introduce.apply(rahim, ["Hi", "."])); // arguments as an array, runs now
const bound = introduce.bind(rahim, "Hey"); // returns a new function, runs later
console.log(bound("?"));
console.log(Math.max.apply(null, [3, 9, 4]), Math.max(...[3, 9, 4]));
const twice = bound.bind({ name: "Karim" }); // a bound function cannot be re-bound
console.log(twice("!"));
```

```text tab=Output
Hello, I am Rahim!
Hi, I am Rahim.
Hey, I am Rahim?
9 9
Hey, I am Rahim!
```

| Basis | `call()` | `apply()` | `bind()` |
| --- | --- | --- | --- |
| Runs the function | `call` runs the function immediately. | `apply` runs the function immediately. | `bind` does not run the function; it returns a new one. |
| Arguments | `call` takes the arguments one by one: `fn.call(obj, a, b)`. | `apply` takes the arguments as an array: `fn.apply(obj, [a, b])`. | `bind` takes arguments one by one and fixes them in advance (partial application). |
| Typical use | `call` is used to borrow a method for one call. | `apply` was used to pass an array as arguments (today spread does this). | `bind` is used for callbacks and event handlers that must keep `this`. |

**Memory trick:** **C**all = **c**omma-separated arguments; **A**pply = **a**rray; **B**ind = **b**ound for later.

**Follow-up:** "Can you re-bind a bound function?" — No; the first `bind` wins, as `twice` shows. `call`, `apply` and `bind` also have **no effect on arrow functions**' `this`.

### Writing Your Own bind {#writing-your-own-bind}

**A custom `bind` returns a new function that, when called, calls the original function with `apply`, passing the saved `this` value and the arguments given at bind time followed by the arguments given at call time.**

```js tab
Function.prototype.myBind = function (context, ...boundArgs) {
  const fn = this; // the function being bound
  return function (...callArgs) {
    return fn.apply(context, [...boundArgs, ...callArgs]);
  };
};
function describe(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}
const user = { name: "Nadia" };
const describeUser = describe.myBind(user, "Dhaka");
console.log(describeUser("Bangladesh"));
```

```text tab=Output
Nadia lives in Dhaka, Bangladesh
```

1. Inside `myBind`, `this` is the function on which `myBind` was called (`describe`), so it is saved as `fn`.
2. The returned function is a **closure** over `fn`, `context` and `boundArgs`.
3. When it is called, `apply` runs `fn` with the saved context and all the arguments.

## Interview Questions {#interview-questions}

#### What is the difference between call(), apply() and bind()?

**All three set the value of `this` for a function explicitly.** **`call`** runs the function immediately with the arguments listed one by one; **`apply`** runs it immediately with the arguments given as an array; **`bind`** does not run it but returns a new function with `this` (and optionally some arguments) permanently fixed.

Explained above: [call(), apply() and bind()](#call-apply-and-bind-2)

#### How do you write your own bind?

**A custom `bind` returns a new function that, when called, calls the original function with `apply`, passing the saved `this` value and the arguments given at bind time followed by the arguments given at call time.**

Explained above: [Writing Your Own bind](#writing-your-own-bind)

## References {#references}

- [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) — MDN Web Docs (function, arrow, class, global and callback contexts), accessed 2026-11-23
- [Function.prototype.call()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call), [apply()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply) and [bind()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind) — MDN Web Docs, accessed 2026-11-23
- [new](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) — MDN Web Docs (the steps of `new`), accessed 2026-11-23
- [Arrow function expressions: cannot be used as methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#cannot_be_used_as_methods) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks (the `this` question set), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
