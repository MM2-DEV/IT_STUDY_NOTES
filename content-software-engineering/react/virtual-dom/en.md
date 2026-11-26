---
description: React notes on Virtual DOM: The Virtual DOM and Screen Updates.
updated: 2026-11-24
layout: concepts
---

### The Virtual DOM and Screen Updates {#the-virtual-dom-and-screen-updates}

**The Virtual DOM is React's in-memory description of the UI — a tree of plain JavaScript objects (React elements); on each update React builds a new tree, compares it with the previous one, and applies only the differences to the real DOM, which is much cheaper than rebuilding the page.**

1. State or props change, so React calls the component functions again (render) and gets a new element tree.
2. React **diffs** the new tree against the previous one (reconciliation).
3. React applies the **minimal** set of real DOM changes (commit) — for example, changing one text node.
4. The browser repaints only what changed.

| Basis | Real DOM | Virtual DOM |
| --- | --- | --- |
| What it is | The real DOM is the browser's tree of page elements. | The Virtual DOM is a lightweight JavaScript object tree in memory. |
| Cost of updates | Updating the real DOM is slow, because it can trigger layout and repaint. | Creating and comparing virtual trees is fast. |
| Who changes it | The real DOM is changed by the browser APIs. | The Virtual DOM is recreated by React on every render. |

**Shadow DOM** is different: it is a browser feature for encapsulating a web component's DOM and styles, not a rendering optimisation.

**Interview tip:** the virtual DOM is not "faster than the DOM" by itself; its value is that you write simple declarative code and React computes small DOM updates for you.

## Interview Questions {#interview-questions}

#### What is the Virtual DOM, and how does React update the screen?

**The Virtual DOM is React's in-memory description of the UI — a tree of plain JavaScript objects (React elements); on each update React builds a new tree, compares it with the previous one, and applies only the differences to the real DOM, which is much cheaper than rebuilding the page.**

Explained above: [The Virtual DOM and Screen Updates](#the-virtual-dom-and-screen-updates)

## References {#references}

- [Render and Commit](https://react.dev/learn/render-and-commit) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
