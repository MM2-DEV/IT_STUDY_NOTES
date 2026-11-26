---
description: React notes on Server-Side Rendering and Hydration.
updated: 2026-11-24
layout: concepts
---

### Server-Side Rendering and Hydration {#server-side-rendering-and-hydration-2}

**Server-side rendering (SSR) runs React on the server to produce the page's HTML, so the user sees content immediately and search engines can read it; hydration is the step in the browser where React attaches event handlers and state to that existing server HTML (with `hydrateRoot`), making it interactive without re-creating the DOM.**

```jsx tab do="click:#like,wait:100"
import { useState } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";

function Like() {
  const [n, setN] = useState(0);
  return (
    <button id="like" onClick={() => setN(n + 1)}>
      likes: {n}
    </button>
  );
}

const html = renderToString(<Like />); // "server": HTML string
console.log("server HTML:", html);
const container = document.getElementById("root");
container.innerHTML = html; // the browser receives this HTML
hydrateRoot(container, <Like />); // attach React to the existing DOM
setTimeout(() => {
  console.log("after click:", container.textContent);
}, 1300);
```

```text tab=Output
server HTML: <button id="like">likes: <!-- -->0</button>
after click: likes: 1
```

The `<!-- -->` in the server HTML is a marker React adds between adjacent text pieces ("likes: " and "0") so that hydration can match them exactly. Before `hydrateRoot` runs, the button is plain HTML and clicks do nothing; after hydration, the same DOM node responds.

| Basis | Client-side rendering (CSR) | Server-side rendering (SSR) |
| --- | --- | --- |
| First HTML | With CSR, the server sends an almost empty HTML page and a JavaScript bundle. | With SSR, the server sends complete HTML for the page. |
| First content visible | With CSR, content appears only after the JavaScript loads and runs. | With SSR, content appears as soon as the HTML arrives. |
| SEO | CSR is weaker for SEO and link previews. | SSR is good for SEO and link previews. |
| Server load | CSR needs only static hosting. | SSR needs a server to render pages (or pre-rendering). |

1. **Static generation (SSG):** pages are rendered to HTML once at build time and served from a CDN — fastest, for content that rarely changes.
2. **Hydration mismatch:** if the server HTML differs from the first client render (for example, using `Date.now()` or `window` during rendering), React reports an error and re-renders on the client.
3. **Streaming SSR (React 18+):** the server sends HTML in chunks — the page shell first, then each `<Suspense>` section when its data is ready — so one slow part does not block the whole page.
4. In practice SSR is done with a framework: **Next.js** (see the Next.js section).

## Interview Questions {#interview-questions}

#### What is server-side rendering? What is hydration?

**Server-side rendering (SSR) runs React on the server to produce the page's HTML, so the user sees content immediately and search engines can read it; hydration is the step in the browser where React attaches event handlers and state to that existing server HTML (with `hydrateRoot`), making it interactive without re-creating the DOM.**

Explained above: [Server-Side Rendering and Hydration](#server-side-rendering-and-hydration-2)

## References {#references}

- [React 18](https://react.dev/blog/2022/03/29/react-v18) — React blog, accessed 2026-11-24
- [renderToString](https://react.dev/reference/react-dom/server/renderToString) and [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
