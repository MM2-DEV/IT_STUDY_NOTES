---
description: React notes on Styling: Ways to Style a React Component, CSS Modules and CSS-in-JS.
updated: 2026-11-24
layout: concepts
---

### Ways to Style a React Component {#ways-to-style-a-react-component}

**The main options are global CSS files with `className`, CSS Modules (locally scoped class names), utility-first CSS (such as Tailwind CSS), CSS-in-JS libraries (styled-components, Emotion), and inline `style` objects for dynamic values; most teams combine CSS Modules or utility classes with a few inline styles.**

```jsx tab
import { createRoot } from "react-dom/client";

function Badge({ status }) {
  const color = status === "paid" ? "green" : "orange";
  return (
    <span
      className={`badge badge-${status}`} // CSS classes (global or module)
      style={{ color, padding: "2px 6px", borderRadius: 4 }} // inline style: a camelCase object
    >
      {status}
    </span>
  );
}

const root = document.getElementById("root");
createRoot(root).render(
  <>
    <Badge status="paid" />
    <Badge status="pending" />
  </>
);

setTimeout(() => {
  console.log(root.innerHTML);
}, 50);
```

```text tab=Output
<span class="badge badge-paid" style="color: green; padding: 2px 6px; border-radius: 4px;">paid</span><span class="badge badge-pending" style="color: orange; padding: 2px 6px; border-radius: 4px;">pending</span>
```

| Approach | Strength | Weakness |
| --- | --- | --- |
| Global CSS | Global CSS is simple and needs no tooling. | Global class names can clash between components. |
| CSS Modules | CSS Modules scope class names to the component automatically. | CSS Modules keep styles in a separate file. |
| Utility CSS (Tailwind) | Utility classes are fast to write and keep the design consistent. | Long class lists can be hard to read. |
| CSS-in-JS | CSS-in-JS keeps styles with the component and supports dynamic, prop-based styles. | Runtime CSS-in-JS adds JavaScript work and has limits with Server Components. |
| Inline `style` | Inline styles are good for truly dynamic values (a width from data). | Inline styles cannot express hover states, media queries or animations. |

**Inline style rules:** `style` takes an object with camelCase property names (`backgroundColor`), and numbers are treated as pixels for most properties (`borderRadius: 4` → `4px`).

### CSS Modules and CSS-in-JS {#css-modules-and-css-in-js}

**A CSS Module is a CSS file whose class names are automatically made unique per file at build time (`Button.module.css` → `Button_primary__a1b2c`), so styles never leak or clash between components; you import it as an object (`styles.primary`). CSS-in-JS is a valid choice, but runtime CSS-in-JS costs performance and works poorly with React Server Components, so static solutions (CSS Modules, Tailwind, zero-runtime CSS-in-JS) are now usually preferred.**

```jsx
// Button.module.css:   .primary { background: teal; color: white; }
import styles from "./Button.module.css";

export function Button({ children }) {
  return <button className={styles.primary}>{children}</button>; // a unique, scoped class name
}
```

Next.js and Vite support CSS Modules out of the box.

## Interview Questions {#interview-questions}

#### What are the ways to style a React component?

**The main options are global CSS files with `className`, CSS Modules (locally scoped class names), utility-first CSS (such as Tailwind CSS), CSS-in-JS libraries (styled-components, Emotion), and inline `style` objects for dynamic values; most teams combine CSS Modules or utility classes with a few inline styles.**

Explained above: [Ways to Style a React Component](#ways-to-style-a-react-component)

#### What are CSS Modules? Is CSS-in-JS recommended?

**A CSS Module is a CSS file whose class names are automatically made unique per file at build time (`Button.module.css` → `Button_primary__a1b2c`), so styles never leak or clash between components; you import it as an object (`styles.primary`). CSS-in-JS is a valid choice, but runtime CSS-in-JS costs performance and works poorly with React Server Components, so static solutions (CSS Modules, Tailwind, zero-runtime CSS-in-JS) are now usually preferred.**

Explained above: [CSS Modules and CSS-in-JS](#css-modules-and-css-in-js)

## References {#references}

- [Adding styles: className and style](https://react.dev/reference/react-dom/components/common#applying-css-styles) — React documentation, accessed 2026-11-24
- [CSS Modules](https://nextjs.org/docs/app/getting-started/css) — Next.js documentation (CSS Modules and global styles), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
