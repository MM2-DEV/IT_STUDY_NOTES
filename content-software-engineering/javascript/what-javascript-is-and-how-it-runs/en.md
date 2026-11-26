---
description: JavaScript notes on What JavaScript Is and How It Runs: What Is JavaScript, What Is ECMAScript, How JavaScript Works (Engine, Call Stack and Execution Context), Compiled or Interpreted (JIT Compilation), Dynamic Typing, and How a Browser Runs JavaScript on Page Load.
updated: 2026-11-24
layout: concepts
---

### What Is JavaScript? {#what-is-javascript}

**JavaScript** is a high-level, dynamically typed, single-threaded and asynchronous programming language with first-class functions that runs in every web browser and, through runtimes such as Node.js, on servers; it is used to make web pages interactive and to build complete applications.

It runs in browsers (to change the page and talk to servers) and in server runtimes such as Node.js, Deno and Bun. It was created by **Brendan Eich** at **Netscape** in **1995**.

**Main characteristics:**

1. It is **high-level**: a garbage collector allocates and frees memory automatically.
2. It is **dynamically typed**: a variable has no fixed type; types are checked while the program runs.
3. It is **single-threaded**: it has one call stack, so it runs one piece of code at a time.
4. It is **asynchronous and non-blocking**: operations that must wait for something — timers (`setTimeout`), network requests (`fetch`), user events and, in Node.js, file and database access — are started by JavaScript but carried out by the runtime (Web APIs or Node.js APIs) outside the call stack. JavaScript does not wait; it runs the next lines. When an operation finishes, the **event loop** runs its callback or promise handler on the call stack (see [Event Loop, Call Stack and Queues](/software-engineering/javascript/event-loop-call-stack-and-queues)). A long calculation in your own code is not handed off: it still blocks the single thread.
5. It is **prototype-based**: objects inherit from other objects; `class` is built on prototypes.
6. It is **multi-paradigm**: it supports imperative, object-oriented and functional programming.

**Asynchronous in action:**

```js tab
console.log("1 start");

setTimeout(() => {
  console.log("3 timer callback (run by the event loop)");
}, 0);

console.log("2 next line runs without waiting");
```

```text tab=Output
1 start
2 next line runs without waiting
3 timer callback (run by the event loop)
```

1. `setTimeout` hands the timer to the runtime and returns at once.
2. JavaScript does not wait; it runs the next line and prints "2".
3. When the timer finishes and the call stack is empty, the event loop runs the callback, which prints "3" — even with a delay of `0`.

### What Is ECMAScript? {#what-is-ecmascript}

**ECMAScript** is the official standard (specification) of the JavaScript language, published as **ECMA-262** and maintained by the **TC39** committee of Ecma International; JavaScript is the language that implements this standard.

Think of ECMAScript as the **rule book** and JavaScript as the **real language** built from it. ECMAScript is a written document that describes exactly how the language must behave: its syntax, its types, and what every built-in feature does. The JavaScript engines (V8, SpiderMonkey and JavaScriptCore) are written to follow these rules, which is why the same code gives the same result in Chrome, Firefox, Safari and Node.js.

**What ECMAScript covers, and what it does not:**

1. ECMAScript defines only the **core language**: syntax, types, operators, functions, classes, modules, and built-in objects such as `Array`, `Map`, `JSON` and `Promise`.
2. Features such as the DOM (`document`), `fetch`, `setTimeout` and `console` are **not** part of ECMAScript. They are **host APIs**, provided by the browser or by Node.js. So the JavaScript we write every day is **ECMAScript plus the host APIs** of the place where it runs — this is why `document` exists in a browser but not in Node.js.

**Versions of ECMAScript (editions):**

1. Each version of the standard is called an **edition**.
2. **ES5** was published in 2009.
3. **ES6**, also called **ES2015**, was the biggest update: it added `let` and `const`, arrow functions, classes, modules and promises.
4. Since 2015 a new edition is published **every year** and is named after the year: ES2016, ES2017 and so on, up to ES2026.

**How a new feature is added:** the TC39 committee moves each proposal through numbered stages, from **Stage 0** (an idea) to **Stage 4** (finished). Only a finished feature is added to the next yearly edition, and the engines then implement it.

### How Does JavaScript Work? {#how-javascript-works}

To understand how JavaScript works inside, we need three core concepts:

1. **JavaScript Engine** — the program that runs the code.
2. **Execution Context** — the environment that is created for the code while it runs.
3. **Call Stack** — the list that tracks which code is running now.

We look at them one by one, each with a code example, and then see how they work together.

#### 1. What Is a JavaScript Engine?

**A JavaScript engine** is a program that understands JavaScript code and executes it.

The computer's processor cannot run JavaScript text directly; it runs only machine instructions. The engine is the translator in between: it reads your code, checks it, converts it into a form the computer can run, and runs it. Every browser and runtime has its own engine.

**Examples of JavaScript engines:**

1. Chrome → **V8**
2. Firefox → **SpiderMonkey**
3. Safari → **JavaScriptCore**
4. Node.js → **V8**

![How a JavaScript engine works (V8, simplified): JavaScript source code goes to the parser, which builds an AST; the Ignition interpreter turns the AST into bytecode and runs it; hot, often-run code goes to the TurboFan optimizing compiler, which produces optimized machine code; if an assumption breaks, the code is de-optimized back to bytecode](/diagrams/software-engineering/js-engine-pipeline.svg)

**How the engine works, step by step:**

1. **Parsing:** the parser reads the source code and checks the syntax. A syntax error is found here, so the program stops before any line runs.
2. **AST:** the parser turns the code into an **Abstract Syntax Tree** — a tree that describes the structure of the program (declarations, expressions, function calls).
3. **Interpretation:** the **Ignition** interpreter turns the AST into **bytecode** (simple instructions) and starts running it immediately, so the program starts quickly.
4. **Optimization:** while the code runs, the engine watches which functions run often ("hot" code). The **TurboFan** compiler turns hot code into **optimized machine code**, which runs much faster.
5. **De-optimization:** if an assumption breaks (for example, a function that always received numbers suddenly receives a string), the engine throws away the optimized code and goes back to bytecode.

This mix of interpreting first and compiling hot code later is called **JIT (Just-In-Time) compilation**.

#### 2. What Is an Execution Context?

**An execution context** is the environment in which JavaScript code runs; it holds the code's variables, functions, scope information (the link to the outer scope) and the value of `this`.

**Types of execution context:**

1. **Global Execution Context (GEC):** created first, when the script starts; it holds the global variables and functions. There is only one.
2. **Function Execution Context (FEC):** created every time a function is called; it holds that function's parameters and local variables.
3. **Eval Execution Context:** created for code run by `eval()` (rarely used).

```js tab
var name = "Rahim";

function greet() {
  var message = "Hello, " + name;
  console.log(message);
}

greet();
console.log(typeof message); // message lived only in greet's context
```

```text tab=Output
Hello, Rahim
undefined
```

1. First the Global Execution Context is created; it holds `name` and `greet`.
2. When `greet()` is called, a new Function Execution Context is created; the local variable `message` lives there.
3. `greet` reads `name` from the global context through the scope chain.
4. When `greet` finishes, its context is removed, so `message` no longer exists outside it.

**The two phases of every execution context:**

1. **Creation phase** (before the code runs):
   1. Memory is reserved for variables and functions.
   2. `var` variables are set to `undefined`.
   3. `let`, `const` and `class` are created but stay uninitialised until their line (the Temporal Dead Zone).
   4. Function declarations are stored completely, so they can be called before their line.
   5. The value of `this` and the link to the outer scope are set.
2. **Execution phase** (the code runs):
   1. The code runs line by line.
   2. Values are assigned to the variables.
   3. Functions are called and expressions are evaluated.

```js tab
console.log(a); // creation phase already set a = undefined
var a = 10;
console.log(a);
greet(); // greet was stored whole in the creation phase

function greet() {
  console.log("Hello");
}
```

```text tab=Output
undefined
10
Hello
```

1. **Creation phase:** `a = undefined` and `greet` = the whole function.
2. **Execution phase:** `console.log(a)` prints `undefined`, then `a` becomes `10` and is printed, then `greet()` prints `Hello`.

This behaviour — variables and functions being available before their line because the creation phase has already set them up — is called **hoisting**.

#### 3. What Is the Call Stack?

**The call stack** is a LIFO (last in, first out) data structure that keeps track of the execution contexts: the context on top is the one running now.

```js tab
function first() {
  console.log("First");
  second();
  console.log("First ends");
}

function second() {
  console.log("Second");
  third();
  console.log("Second ends");
}

function third() {
  console.log("Third");
}

first();
```

```text tab=Output
First
Second
Third
Second ends
First ends
```

1. The Global Execution Context is pushed first.
2. `first()` is called, so its context is pushed.
3. `second()` is called, so its context is pushed.
4. `third()` is called, so its context is pushed: the stack is now Global → first → second → third (top).
5. `third()` finishes and is popped; `second()` continues and prints "Second ends".
6. `second()` finishes and is popped; `first()` continues and prints "First ends".
7. `first()` finishes and is popped; only the global context is left.

**Stack overflow:** if functions keep calling themselves without ending (infinite recursion), the stack runs out of space and JavaScript throws `RangeError: Maximum call stack size exceeded`.

#### 4. How Everything Works Together

```js tab
var x = 10;

function multiply(a, b) {
  var result = a * b;
  return result;
}

function calculate() {
  var output = multiply(5, 3);
  console.log(output);
}

calculate();
```

```text tab=Output
15
```

1. The engine **parses** the code.
2. The **Global Execution Context** is created and pushed on the call stack.
3. **Creation phase:** `x = undefined`, and `multiply` and `calculate` are stored.
4. **Execution phase:** `x = 10`, then `calculate()` is called.
5. The `calculate()` context is **pushed**.
6. `multiply(5, 3)` is called, and the `multiply()` context is **pushed** (`a = 5`, `b = 3`, `result = 15`).
7. `multiply()` returns `15`, and its context is **popped**.
8. `calculate()` prints `15`, finishes, and its context is **popped**.
9. The global code ends.

![The call stack over time: 1. parse, stack empty; 2. global context created, Global on the stack; 3. calculate() pushed; 4. multiply(5, 3) pushed on top; 5. multiply() popped after returning 15; 6. calculate() popped, only Global left](/diagrams/software-engineering/js-execution-context.svg)

#### 5. Important Points to Remember

1. The JavaScript engine parses and executes the code.
2. An execution context is the environment in which code runs.
3. The Global Execution Context is created first; each function call creates a Function Execution Context.
4. Every execution context has a creation phase and an execution phase.
5. The call stack follows LIFO: a call pushes a context, and a return pops it.
6. JavaScript runs synchronous code on a single call stack, one context at a time.

### Compiled or Interpreted: JIT Compilation {#compiled-or-interpreted-jit-compilation}

**JavaScript is usually called an interpreted language, but modern engines use Just-In-Time (JIT) compilation:** the code is first interpreted as bytecode, and the parts that run often ("hot" code) are compiled to fast machine code while the program is running.

How V8 runs a script:

1. **Parsing:** the source code is turned into an Abstract Syntax Tree (AST). Syntax errors are found at this stage, before any line runs.
2. **Interpreting:** the **Ignition** interpreter turns the AST into bytecode and starts executing it immediately, so the program starts quickly.
3. **Profiling:** while the code runs, the engine records which functions run often and with which types of values.
4. **Optimising:** the **TurboFan** compiler compiles hot functions into optimised machine code.
5. **De-optimising:** if an assumption breaks (for example, a function that always received numbers suddenly receives a string), the engine throws away the optimised code and goes back to the bytecode.

**Interview tip:** the best one-line answer is "JIT-compiled: interpreted at first, then compiled to machine code at runtime".

### Dynamic Typing {#dynamic-typing}

**JavaScript is dynamically typed:** a variable has no fixed type; the type belongs to the value, is checked only while the program runs, and the same variable can hold a number now and a string later.

```js
let value = 42; // number
value = "forty-two"; // now a string: allowed
value = { n: 42 }; // now an object: allowed
```

JavaScript is also **weakly typed**: it converts types automatically when they are mixed (`"5" * 2` is `10`). This automatic conversion is called **type coercion** (see [Type Coercion: Implicit and Explicit Conversion](/software-engineering/javascript/equality-and-type-coercion#type-coercion-implicit-and-explicit-conversion)). TypeScript adds static types on top of JavaScript (see [What TypeScript Is and Why It Is Used](/software-engineering/typescript/what-typescript-is-and-why-it-is-used)).

### How Does a Browser Run JavaScript on Page Load? {#how-a-browser-runs-javascript-on-page-load}

**When a browser loads a page,** it parses the HTML into the DOM; when the parser reaches a normal `<script>` tag, it stops, downloads and runs the script, and then continues — unless the script has `defer`, `async` or `type="module"`.

1. The browser downloads the HTML and starts parsing it into the **DOM** tree.
2. At a classic `<script src="…">`, HTML parsing **pauses** until the script is downloaded and executed (the script may change the page).
3. With `defer`, the script downloads in parallel and runs **after** the HTML is parsed, in order; module scripts (`type="module"`) are deferred by default.
4. With `async`, the script downloads in parallel and runs **as soon as it arrives**, in any order.
5. `DOMContentLoaded` fires when the HTML is parsed; `load` fires when images and other resources have loaded too.

**Best practice:** put scripts in `<head>` with `defer` (or use modules), so they do not block parsing. Script loading is covered in [Loading Scripts](/software-engineering/javascript/loading-scripts).

## Interview Questions {#interview-questions}

#### What is JavaScript, and how does it work?

**JavaScript** is a high-level, dynamically typed, single-threaded and asynchronous programming language with first-class functions that runs in every web browser and, through runtimes such as Node.js, on servers. An engine (such as V8) parses and JIT-compiles the code and runs it on a single call stack; asynchronous operations (timers, network requests, events) are carried out by the runtime, and the event loop runs their callbacks when they finish, so the program never waits for them.

Explained above: [What Is JavaScript?](#what-is-javascript) and [How Does JavaScript Work?](#how-javascript-works)

#### What is ECMAScript? How is it different from JavaScript?

**ECMAScript** is the official standard of the language (ECMA-262, maintained by TC39 of Ecma International); JavaScript is the language that implements it, together with host APIs such as the DOM, `fetch` and timers, which are not part of ECMAScript.

Explained above: [What Is ECMAScript?](#what-is-ecmascript)

#### What is an execution context? What are its phases, and how does the call stack work?

**An execution context** is the environment in which a piece of code runs (its variables, functions, scope-chain link and `this`); it is built in a creation phase and an execution phase. The **call stack** holds these contexts: the global context is at the bottom, each function call pushes a new context and each return pops it.

Explained above: [How Does JavaScript Work?](#how-javascript-works)

#### Is JavaScript a compiled or an interpreted language?

**JavaScript is usually called an interpreted language, but modern engines use Just-In-Time (JIT) compilation:** the code is first interpreted as bytecode, and the parts that run often ("hot" code) are compiled to fast machine code while the program is running.

Explained above: [Compiled or Interpreted: JIT Compilation](#compiled-or-interpreted-jit-compilation)

#### Is JavaScript statically or dynamically typed?

**JavaScript is dynamically typed:** a variable has no fixed type; the type belongs to the value, is checked only while the program runs, and the same variable can hold a number now and a string later.

Explained above: [Dynamic Typing](#dynamic-typing)

#### How is JavaScript executed when a browser loads a page?

**When a browser loads a page,** it parses the HTML into the DOM; when the parser reaches a normal `<script>` tag, it stops, downloads and runs the script, and then continues — unless the script has `defer`, `async` or `type="module"`.

Explained above: [How Does a Browser Run JavaScript on Page Load?](#how-a-browser-runs-javascript-on-page-load)

## References {#references}

- [Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting) — MDN Web Docs, accessed 2026-11-24
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — MDN Web Docs, accessed 2026-11-24
- [JavaScript (Glossary)](https://developer.mozilla.org/en-US/docs/Glossary/JavaScript) — MDN Web Docs (history, where JavaScript runs), accessed 2026-11-24
- [JavaScript technologies overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/JavaScript_technologies_overview) — MDN Web Docs (ECMAScript, editions, core language vs Web APIs), accessed 2026-11-24
- [JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) — MDN Web Docs (engine and host, heap, stack of execution contexts, job queue), accessed 2026-11-24
- [Call stack](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack) — MDN Web Docs, accessed 2026-11-24
- [let: temporal dead zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz) — MDN Web Docs, accessed 2026-11-24
- [JavaScript data types and data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures) — MDN Web Docs, accessed 2026-11-23
- [script: the Script element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) — MDN Web Docs (`defer`, `async`, modules), accessed 2026-11-23
- [ECMA-262: ECMAScript Language Specification](https://tc39.es/ecma262/) — Ecma International TC39 (including [Execution Contexts](https://tc39.es/ecma262/#sec-execution-contexts)), accessed 2026-11-24
- [ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) — Ecma International (list of editions and their dates), accessed 2026-11-24
- [The TC39 Process](https://tc39.es/process-document/) — Ecma International TC39 (proposal stages), accessed 2026-11-24
- [V8 documentation](https://v8.dev/docs), [Ignition](https://v8.dev/docs/ignition) and [TurboFan](https://v8.dev/docs/turbofan) — V8, accessed 2026-11-24
- [Launching Ignition and TurboFan](https://v8.dev/blog/launching-ignition-and-turbofan) — V8 blog, accessed 2026-11-24
- [JavaScript Interview Questions](https://www.geeksforgeeks.org/javascript/javascript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [JavaScript Questions](https://roadmap.sh/questions/javascript) — roadmap.sh, accessed 2026-11-23
