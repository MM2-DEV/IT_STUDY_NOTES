---
description: React notes on React Fiber.
updated: 2026-11-24
layout: concepts
---

### React Fiber {#react-fiber-2}

**Fiber is the reconciliation engine introduced in React 16: it represents each component as a "fiber" (a unit of work) so that React can split rendering into small pieces, pause and resume it, and give urgent updates (such as typing) priority over less urgent ones (such as a large list).**

1. **Incremental rendering:** rendering work can be spread across several frames instead of blocking the main thread.
2. **Priorities:** urgent updates interrupt non-urgent ones; this is what makes concurrent features such as `useTransition` possible.
3. **Two phases:** the interruptible **render** phase (calculating changes) and the non-interruptible **commit** phase (applying them to the DOM).

## Interview Questions {#interview-questions}

#### What is React Fiber?

**Fiber is the reconciliation engine introduced in React 16: it represents each component as a "fiber" (a unit of work) so that React can split rendering into small pieces, pause and resume it, and give urgent updates (such as typing) priority over less urgent ones (such as a large list).**

Explained above: [React Fiber](#react-fiber-2)

## References {#references}

- [Render and Commit](https://react.dev/learn/render-and-commit) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
