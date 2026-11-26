---
description: Next.js notes on Custom App, Document and Error Pages: _app vs _document.
updated: 2026-11-24
layout: concepts
---

### _app vs _document {#app-vs-document}

**`pages/_app.tsx` is a React component that wraps every page — it runs on the server and in the browser and is used for a shared layout, global CSS, providers and state that persists between pages; `pages/_document.tsx` customises the outer HTML document (`<html>`, `<head>`, `<body>` attributes) and is rendered only on the server, so it cannot use event handlers or browser logic.**

```tsx tab="pages/_app.tsx"
// pages/_app.tsx — wraps every page: shared layout, global CSS, providers
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div id="app-shell">
      <nav>Study Shop</nav>
      <Component {...pageProps} />
    </div>
  );
}
```

```tsx tab="pages/_document.tsx"
// pages/_document.tsx — the HTML document, rendered only on the server
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="theme-light">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
```

```text tab="HTML of /strict/1"
<html lang="en"> <body class="theme-light"> <nav>Study Shop</nav> <h1>Post 1</h1>
```

| Basis | `_app` | `_document` |
| --- | --- | --- |
| Runs | `_app` runs on the server and in the browser. | `_document` runs only on the server. |
| Purpose | `_app` holds the shared layout, global CSS imports, providers and page state. | `_document` sets the `<html lang>`, `<body>` class and other document markup. |
| Interactivity | `_app` can use state, effects and event handlers. | `_document` cannot use event handlers or Hooks. |
| App Router equivalent | The root `app/layout.tsx` replaces `_app`. | The root `app/layout.tsx` (which renders `<html>` and `<body>`) replaces `_document`. |

**Error pages:** `pages/404.tsx` is the custom "not found" page (statically generated, shown above as "Page not found"); `pages/500.tsx` customises the static server-error page; `pages/_error.tsx` handles errors on both server and client for advanced cases. App Router equivalents: `not-found.tsx`, `error.tsx` and `global-error.tsx`.

## Interview Questions {#interview-questions}

#### What are _app and _document? How do they differ?

**`pages/_app.tsx` is a React component that wraps every page — it runs on the server and in the browser and is used for a shared layout, global CSS, providers and state that persists between pages; `pages/_document.tsx` customises the outer HTML document (`<html>`, `<head>`, `<body>` attributes) and is rendered only on the server, so it cannot use event handlers or browser logic.**

Explained above: [_app vs _document](#app-vs-document)

## References {#references}

- [Custom App](https://nextjs.org/docs/pages/building-your-application/routing/custom-app), [Custom Document](https://nextjs.org/docs/pages/building-your-application/routing/custom-document) and [Custom Errors](https://nextjs.org/docs/pages/building-your-application/routing/custom-error) — Next.js documentation (Pages Router), accessed 2026-11-24
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
