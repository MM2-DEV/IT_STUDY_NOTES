---
description: Next.js notes on Styling: Global CSS, CSS Modules and Tailwind.
updated: 2026-11-24
layout: concepts
---

### Global CSS, CSS Modules and Tailwind {#global-css-css-modules-and-tailwind}

**Import global CSS (resets, base styles) once in the root layout; use CSS Modules (`*.module.css`) for component styles, whose class names Next.js makes unique at build time; and add utility-first CSS such as Tailwind CSS through its PostCSS plugin. Sass is supported after installing `sass`. Runtime CSS-in-JS libraries need extra setup with Server Components.**

```tsx
// app/styled/Button.module.css:   .primary { background: teal; color: white; }
import styles from "./Button.module.css";

export default function Page() {
  return <button className={styles.primary}>Buy</button>;          // a unique, scoped class name
}
```

```text tab="HTML"
<button class="OwMjya_primary">Buy</button>
```

1. **Global CSS** (`import "./globals.css"` in `app/layout.tsx`) applies to every page; keep it small to avoid clashes.
2. **CSS Modules** prevent class-name collisions between components with no runtime cost.
3. **Tailwind CSS** generates only the utility classes used in your files; `create-next-app` can set it up.
4. Comparison of the approaches: [Styling](/software-engineering/react/styling).

## Interview Questions {#interview-questions}

#### How do you style a Next.js app? Global CSS, CSS Modules and Tailwind?

**Import global CSS (resets, base styles) once in the root layout; use CSS Modules (`*.module.css`) for component styles, whose class names Next.js makes unique at build time; and add utility-first CSS such as Tailwind CSS through its PostCSS plugin. Sass is supported after installing `sass`. Runtime CSS-in-JS libraries need extra setup with Server Components.**

Explained above: [Global CSS, CSS Modules and Tailwind](#global-css-css-modules-and-tailwind)

## References {#references}

- [CSS](https://nextjs.org/docs/app/getting-started/css) — Next.js documentation (global CSS, CSS Modules, Tailwind CSS), accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
