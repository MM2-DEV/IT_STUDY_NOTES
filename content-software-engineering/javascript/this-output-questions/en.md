---
description: JavaScript notes on `this` Output Questions: this in an IIFE and an Arrow Function Inside a Method.
updated: 2026-11-24
layout: concepts
---

### this in an IIFE and an Arrow Function Inside a Method {#this-in-an-iife-and-an-arrow-function-inside-a-method}

**The IIFE inside the method gets the global object (non-strict mode), because it is a plain function call; the arrow function inside the method gets the method's `this`, the object.**

```js tab
const user = {
  name: "Rahim",
  show() {
    (function () {
      console.log("IIFE:", this === globalThis);
    })();
    const inner = () => {
      console.log("arrow:", this.name);
    };
    inner();
  },
};
user.show();
```

```text tab=Output
IIFE: true
arrow: Rahim
```

In strict mode the IIFE would get `this === undefined`.

## Interview Questions {#interview-questions}

#### What is the output: an IIFE and an arrow function inside a method?

**The IIFE inside the method gets the global object (non-strict mode), because it is a plain function call; the arrow function inside the method gets the method's `this`, the object.**

Explained above: [this in an IIFE and an Arrow Function Inside a Method](#this-in-an-iife-and-an-arrow-function-inside-a-method)

## References {#references}

- [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) — MDN Web Docs (function, arrow, class, global and callback contexts), accessed 2026-11-23
- [Arrow function expressions: cannot be used as methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#cannot_be_used_as_methods) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks (the `this` question set), accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
