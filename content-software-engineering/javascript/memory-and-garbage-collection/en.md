---
description: JavaScript notes on Memory and Garbage Collection: Memory Management and Garbage Collection, Causes of Memory Leaks, Finding Memory Leaks.
updated: 2026-11-24
layout: concepts
---

### Memory Management and Garbage Collection {#memory-management-and-garbage-collection}

**JavaScript manages memory automatically:** memory is allocated when values are created, and a **garbage collector** frees memory that is no longer **reachable** from the program — that is, objects that can no longer be reached from the roots (global variables and the variables on the current call stack) through any chain of references.

**The memory life cycle:**

1. **Allocate:** memory is reserved when you create values — primitives and references in the **stack** (for function calls and local variables), objects, arrays and functions in the **heap**.
2. **Use:** read and write the values.
3. **Release:** the garbage collector frees heap memory that is no longer reachable; stack memory is freed automatically when a function returns.

**The mark-and-sweep algorithm** (used by all modern engines):

1. **Mark:** starting from the roots, the collector follows every reference and marks every object it can reach.
2. **Sweep:** every object that was **not** marked is unreachable, so its memory is freed.

Because reachability is used (not reference counting), **circular references are not a problem**: two objects that refer only to each other, but are unreachable from the roots, are collected. V8 also uses a **generational** collector: most objects die young, so new objects are collected frequently and cheaply, and long-lived objects are moved to an "old" area collected less often.

### Causes of Memory Leaks {#causes-of-memory-leaks}

**A memory leak is memory that the program no longer needs but that the garbage collector cannot free, because something still references it;** in front-end code the usual causes are forgotten timers and event listeners, closures that capture large data, growing caches or global variables, and references to DOM elements that were removed from the page (detached DOM nodes).

**Common causes:**

1. **Uncleared timers:** a `setInterval` that is never cleared keeps its callback and everything the callback uses.
2. **Event listeners that are never removed**, especially on `window` or `document`, or listeners added again on every render.
3. **Closures** that keep large objects reachable (see [Closures and Memory Leaks](/software-engineering/javascript/closures-and-iife#closures-and-memory-leaks)).
4. **Detached DOM nodes:** elements removed from the page but still referenced from JavaScript.

```html tab
<div id="panel"><table id="report"><tr><td>big table</td></tr></table></div>
<script>
  const cache = { report: document.getElementById("report") }; // a long-lived reference
  document.getElementById("panel").innerHTML = ""; // the table is removed from the page
  console.log("in the page:", document.contains(cache.report));
  console.log("still in memory:", cache.report.tagName); // detached, but not collectable
  cache.report = null; // now the GC can free it
  console.log("reference cleared");
</script>
```

```text tab="Console output"
in the page: false
still in memory: TABLE
reference cleared
```

**A detached DOM node** is an element that is no longer in the document but cannot be garbage-collected because JavaScript still references it — and it keeps its whole subtree alive with it.

**In React:** always return a clean-up function from `useEffect` that clears timers, removes listeners, aborts fetches and closes subscriptions.

### Finding Memory Leaks {#finding-memory-leaks}

**Use the Memory and Performance panels of the browser DevTools: watch whether memory keeps growing while you repeat an action, then compare heap snapshots taken before and after to find the objects that should have been freed and see what still references them.**

1. **Reproduce:** repeat the suspected action several times (open and close a modal, navigate between pages).
2. **Take heap snapshots:** in the Memory panel, take a snapshot, repeat the action, force garbage collection (the bin icon), and take another snapshot.
3. **Compare the snapshots:** use the "Comparison" view to see which objects increased; search for `Detached` to find detached DOM trees.
4. **Read the retainers:** select a leaked object and look at its "Retainers" path — it shows the variable, closure or listener that keeps it alive.

In Node.js, watch `process.memoryUsage().heapUsed` over time and take heap snapshots with `node --inspect` and Chrome DevTools.

## Interview Questions {#interview-questions}

#### How does JavaScript manage memory? What is garbage collection?

**JavaScript manages memory automatically:** memory is allocated when values are created, and a **garbage collector** frees memory that is no longer **reachable** from the program — that is, objects that can no longer be reached from the roots (global variables and the variables on the current call stack) through any chain of references.

Explained above: [Memory Management and Garbage Collection](#memory-management-and-garbage-collection)

#### What causes memory leaks? How do closures and detached DOM nodes cause them?

**A memory leak is memory that the program no longer needs but that the garbage collector cannot free, because something still references it;** in front-end code the usual causes are forgotten timers and event listeners, closures that capture large data, growing caches or global variables, and references to DOM elements that were removed from the page (detached DOM nodes).

Explained above: [Causes of Memory Leaks](#causes-of-memory-leaks)

#### How do you identify memory leaks?

**Use the Memory and Performance panels of the browser DevTools: watch whether memory keeps growing while you repeat an action, then compare heap snapshots taken before and after to find the objects that should have been freed and see what still references them.**

Explained above: [Finding Memory Leaks](#finding-memory-leaks)

## References {#references}

- [Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) — MDN Web Docs (reachability, mark-and-sweep), accessed 2026-11-23
- [Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems) — Chrome DevTools documentation (heap snapshots, detached DOM trees), accessed 2026-11-23
- [Analyze runtime performance](https://developer.chrome.com/docs/devtools/performance) — Chrome DevTools documentation, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
