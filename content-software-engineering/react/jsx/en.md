---
description: React notes on JSX: JSX and What It Compiles To, Rules of JSX, Capitalised Component Names.
updated: 2026-11-24
layout: concepts
---

### JSX and What It Compiles To {#jsx-and-what-it-compiles-to}

**JSX** is a syntax extension that lets you write HTML-like markup in JavaScript; browsers cannot run it, so a compiler (Babel, SWC, esbuild, TypeScript) turns each tag into a function call that returns a plain object describing the UI (a React element).

1. Since React 17 the **automatic runtime** compiles to `jsx()` from `react/jsx-runtime`, so `import React` is no longer needed in every file.
2. The older **classic runtime** compiled to `React.createElement()`.
3. Values in `{ }` are JavaScript expressions, and text is escaped automatically (protection against XSS).
4. React can be used without JSX by calling `createElement` directly; JSX is just easier to read.

```jsx
const element = <h1 className="title">Hello, {name}!</h1>;
```

```js tab="Compiled (automatic runtime)"
import { jsxs } from "react/jsx-runtime";
const element = /* @__PURE__ */ jsxs("h1", {
  className: "title",
  children: ["Hello, ", name, "!"],
});
```

```js tab="Compiled (classic runtime)"
const element = /* @__PURE__ */ React.createElement(
  "h1",
  { className: "title" },
  "Hello, ",
  name,
  "!"
);
```

(Output of esbuild.)

### Rules of JSX {#rules-of-jsx}

**Return one root element (or a Fragment `<>…</>`), close every tag, use camelCase attribute names (`className`, `htmlFor`, `onClick`), pass `style` as an object, and put only expressions — not statements such as `if` or `for` — inside `{ }`.**

1. **One root:** JSX compiles to one function call, so siblings must be wrapped; a Fragment adds no extra DOM node.
2. **`className` and `htmlFor`:** `class` and `for` are reserved words in JavaScript.
3. **Expressions only:** use `{cond && …}`, `{cond ? a : b}` and `{items.map(…)}`; put `if` before the `return`.
4. **Comments** are written as `{/* … */}`.

```jsx tab
import { createRoot } from "react-dom/client";

function Profile({ user }) {
  const isAdmin = user.role === "admin";
  return (
    <>
      <label htmlFor="email">Email</label>
      <input id="email" className="field" defaultValue={user.email} />
      <p style={{ fontWeight: "bold" }}>{user.name.toUpperCase()}</p>
      {isAdmin && <span>Admin</span>}
    </>
  );
}

const root = document.getElementById("root");
createRoot(root).render(
  <Profile user={{ name: "Nadia", email: "n@example.com", role: "admin" }} />
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<label for="email">Email</label><input id="email" class="field" value="n@example.com"><p style="font-weight: bold;">NADIA</p><span>Admin</span>
```

Lists are rendered with `map()` and a unique `key` — see [Conditional Rendering, Lists and Keys](/software-engineering/react/conditional-rendering-lists-and-keys).

### Capitalised Component Names {#capitalised-component-names}

**JSX uses the first letter to decide what a tag is: a lowercase tag becomes a built-in HTML element (a string), while a capitalised tag refers to your component; a lowercase component name is treated as an unknown HTML tag, so the component never runs.**

```jsx tab
import { createRoot } from "react-dom/client";

// wrong: lowercase
function greeting() {
  return <p>From the component</p>;
}

// right
function Greeting() {
  return <p>From the component</p>;
}

const root = document.getElementById("root");
createRoot(root).render(
  <div>
    <greeting />
    <Greeting />
  </div>
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
[error] The tag <greeting> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.
<div><greeting></greeting><p>From the component</p></div>
```

## Interview Questions {#interview-questions}

#### What is JSX, and what does it compile to?

**JSX** is a syntax extension that lets you write HTML-like markup in JavaScript; browsers cannot run it, so a compiler (Babel, SWC, esbuild, TypeScript) turns each tag into a function call that returns a plain object describing the UI (a React element).

Explained above: [JSX and What It Compiles To](#jsx-and-what-it-compiles-to)

#### What are the rules of JSX?

**Return one root element (or a Fragment `<>…</>`), close every tag, use camelCase attribute names (`className`, `htmlFor`, `onClick`), pass `style` as an object, and put only expressions — not statements such as `if` or `for` — inside `{ }`.**

Explained above: [Rules of JSX](#rules-of-jsx)

#### Why must component names start with a capital letter?

**JSX uses the first letter to decide what a tag is: a lowercase tag becomes a built-in HTML element (a string), while a capitalised tag refers to your component; a lowercase component name is treated as an unknown HTML tag, so the component never runs.**

Explained above: [Capitalised Component Names](#capitalised-component-names)

## References {#references}

- [Quick Start](https://react.dev/learn), [Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx) and [Your First Component](https://react.dev/learn/your-first-component) — React documentation, accessed 2026-11-23
- [Introducing the New JSX Transform](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html) — React blog, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
