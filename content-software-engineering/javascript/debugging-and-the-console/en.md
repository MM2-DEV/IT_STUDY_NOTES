---
description: JavaScript notes on Debugging and the Console: Debugging a JavaScript Application.
updated: 2026-11-24
layout: concepts
---

### Debugging a JavaScript Application {#debugging-a-javascript-application}

**Reproduce the bug, then use the browser DevTools (or the Node.js inspector) to pause the code with breakpoints or the `debugger` statement, step through it while inspecting variables and the call stack, and check the Console and Network tabs for errors and failing requests.**

1. **Reproduce** the problem reliably and note the exact steps and inputs.
2. **Read the error:** the message and the stack trace point to the file and line.
3. **Set breakpoints** in the DevTools Sources panel (line, conditional, DOM-change and XHR/fetch breakpoints), or write `debugger;` in the code — execution pauses there when DevTools is open.
4. **Check the Network tab** for failed requests, wrong status codes and response bodies.
5. **Fix, then add a test** that would have caught the bug.

For Node.js, run `node --inspect app.js` and open `chrome://inspect`, or use the VS Code debugger. Remove `debugger` statements and noisy `console.log` calls before committing.

## Interview Questions {#interview-questions}

#### How do you debug a JavaScript application?

**Reproduce the bug, then use the browser DevTools (or the Node.js inspector) to pause the code with breakpoints or the `debugger` statement, step through it while inspecting variables and the call stack, and check the Console and Network tabs for errors and failing requests.**

Explained above: [Debugging a JavaScript Application](#debugging-a-javascript-application)

## References {#references}

- [Analyze runtime performance](https://developer.chrome.com/docs/devtools/performance) — Chrome DevTools documentation, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
