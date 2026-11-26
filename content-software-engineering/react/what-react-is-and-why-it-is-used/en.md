---
description: React notes on What React Is and Why It Is Used: What React Is and Why It Is Used, Advantages and Limitations of React, React vs Plain JavaScript: Declarative vs Imperative.
updated: 2026-11-24
layout: concepts
---

### What Is React, and Why Is It Used? {#what-react-is-and-why-it-is-used-2}

**React** is a JavaScript **library** for building user interfaces from reusable **components**: you describe what the UI should look like for the current data, and React updates the DOM efficiently when the data changes.

1. **Components** split the UI into small, reusable pieces (button, form, page).
2. **Declarative:** you write the result for a given state; React works out the DOM changes.
3. **Efficient updates:** React compares the new UI with the old one and changes only what is different.
4. **One-way data flow:** data goes down through props, which keeps the app predictable.
5. It is a **library**, not a framework: routing and data fetching come from other libraries or from a framework such as **Next.js**.

```jsx tab
import { useState } from "react";
import { createRoot } from "react-dom/client";

function LikeButton({ label }) {
  const [likes, setLikes] = useState(0);
  return (
    <button onClick={() => setLikes(likes + 1)}>
      {label} ({likes})
    </button>
  );
}

const root = document.getElementById("root");
createRoot(root).render(
  <div>
    <LikeButton label="A" />
    <LikeButton label="B" />
  </div>
);

setTimeout(() => {
  root.querySelector("button").click();
  setTimeout(() => {
    console.log(root.innerHTML);
  }, 50);
}, 50);
```

```text tab=Output
<div><button>A (1)</button><button>B (0)</button></div>
```

Each `LikeButton` keeps its own state: clicking the first one did not change the second.

### Advantages and Limitations of React {#advantages-and-limitations-of-react}

**React's advantages are reusable components, simple declarative code, good performance by default and a huge ecosystem; its limitations are that it covers only the UI layer, has a learning curve (JSX, Hooks, re-rendering), and a client-only React app loads slower and is weaker for SEO than server-rendered pages.**

| Advantages | Limitations |
| --- | --- |
| Reusable components save development time. | React needs other libraries for routing, data fetching and global state. |
| Declarative code is easy to read, test and debug. | Hooks and rendering rules take time to learn well. |
| Only the changed parts of the DOM are updated. | Large lists and frequent re-renders need optimisation. |
| The same model works for web, server (Next.js) and mobile (React Native). | A client-only app shows a blank page until the JavaScript loads (solved with server rendering). |

### React vs Plain JavaScript: Declarative vs Imperative {#react-vs-plain-javascript-declarative-vs-imperative}

**JavaScript is the language; React is a library written in it. With plain JavaScript you update the page imperatively — find each element and change it step by step — while with React you declare what the UI should be for the current state, and React keeps the DOM in sync.**

```jsx tab
import { useState } from "react";
import { createRoot } from "react-dom/client";

// Imperative: you write every DOM change yourself
const box = document.createElement("div");
document.body.append(box);
let count = 0;
box.textContent = `Count: ${count}`;
count++;
box.textContent = `Count: ${count}`; // forget this line and the UI is wrong

// Declarative: the UI is a function of state
function Counter() {
  const [n] = useState(1);
  return <p>Count: {n}</p>;
}

const root = document.getElementById("root");
createRoot(root).render(<Counter />);
setTimeout(() => {
  console.log(box.textContent, "|", root.innerHTML);
}, 50);
```

```text tab=Output
Count: 1 | <p>Count: 1</p>
```

**Interview tip:** the key phrase is "UI = f(state)": you change the state, and React re-renders the UI.

## Interview Questions {#interview-questions}

#### What is React, and why is it used?

**React** is a JavaScript **library** for building user interfaces from reusable **components**: you describe what the UI should look like for the current data, and React updates the DOM efficiently when the data changes.

Explained above: [What Is React, and Why Is It Used?](#what-react-is-and-why-it-is-used-2)

#### What are the advantages and limitations of React?

**React's advantages are reusable components, simple declarative code, good performance by default and a huge ecosystem; its limitations are that it covers only the UI layer, has a learning curve (JSX, Hooks, re-rendering), and a client-only React app loads slower and is weaker for SEO than server-rendered pages.**

Explained above: [Advantages and Limitations of React](#advantages-and-limitations-of-react)

#### What is the difference between React and plain JavaScript (declarative vs imperative)?

**JavaScript is the language; React is a library written in it. With plain JavaScript you update the page imperatively — find each element and change it step by step — while with React you declare what the UI should be for the current state, and React keeps the DOM in sync.**

Explained above: [React vs Plain JavaScript: Declarative vs Imperative](#react-vs-plain-javascript-declarative-vs-imperative)

## References {#references}

- [Quick Start](https://react.dev/learn), [Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx) and [Your First Component](https://react.dev/learn/your-first-component) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
