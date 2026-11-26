---
description: JavaScript notes on Object Immutability with freeze, seal and preventExtensions: freeze, seal and preventExtensions.
updated: 2026-11-24
layout: concepts
---

### freeze, seal and preventExtensions {#freeze-seal-and-preventextensions}

**`Object.freeze()`** makes an object completely read-only (no adding, deleting or changing properties); **`Object.seal()`** stops adding and deleting properties but still allows existing ones to be changed; **`Object.preventExtensions()`** only stops new properties from being added. All three are **shallow**.

```js tab
"use strict";
const tryIt = (label, fn) => {
  try {
    fn();
    console.log(label, "ok");
  } catch (e) {
    console.log(label, e.constructor.name);
  }
};

const frozen = Object.freeze({ a: 1 });
tryIt("freeze change:", () => {
  frozen.a = 2;
});
tryIt("freeze add:   ", () => {
  frozen.b = 2;
});
tryIt("freeze delete:", () => {
  delete frozen.a;
});

const sealed = Object.seal({ a: 1 });
tryIt("seal change:  ", () => {
  sealed.a = 2;
});
tryIt("seal add:     ", () => {
  sealed.b = 2;
});
tryIt("seal delete:  ", () => {
  delete sealed.a;
});

const fixed = Object.preventExtensions({ a: 1 });
tryIt("prevent change:", () => {
  fixed.a = 2;
});
tryIt("prevent add:   ", () => {
  fixed.b = 2;
});
tryIt("prevent delete:", () => {
  delete fixed.a;
});

console.log(
  Object.isFrozen(frozen),
  Object.isSealed(sealed),
  Object.isExtensible(fixed),
);
```

```text tab=Output
freeze change: TypeError
freeze add:    TypeError
freeze delete: TypeError
seal change:   ok
seal add:      TypeError
seal delete:   TypeError
prevent change: ok
prevent add:    TypeError
prevent delete: ok
true true false
```

In strict mode a forbidden operation throws a `TypeError`; in non-strict mode it fails silently.

**Follow-up:** "Is `Object.freeze` deep?" — No, nested objects stay mutable; write a recursive `deepFreeze`. "How is it different from `const`?" — See [const vs Object.freeze()](/software-engineering/javascript/variables-undefined-and-null#const-vs-object-freeze).

## Interview Questions {#interview-questions}

#### What is the difference between Object.freeze(), Object.seal() and Object.preventExtensions()?

**`Object.freeze()`** makes an object completely read-only (no adding, deleting or changing properties); **`Object.seal()`** stops adding and deleting properties but still allows existing ones to be changed; **`Object.preventExtensions()`** only stops new properties from being added. All three are **shallow**.

Explained above: [freeze, seal and preventExtensions](#freeze-seal-and-preventextensions)

## References {#references}

- [Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze), [Object.seal()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal) and [Object.preventExtensions()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
