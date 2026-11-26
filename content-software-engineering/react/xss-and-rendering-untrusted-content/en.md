---
description: React notes on XSS and Rendering Untrusted Content: XSS Protection and dangerouslySetInnerHTML.
updated: 2026-11-24
layout: concepts
---

### XSS Protection and dangerouslySetInnerHTML {#xss-protection-and-dangerouslysetinnerhtml}

**React escapes every value placed in JSX with `{ }`, so text from users is shown as text and never run as HTML or script, which prevents most cross-site scripting (XSS); `dangerouslySetInnerHTML={{ __html: html }}` turns this protection off and inserts raw HTML, so it must only receive trusted or sanitised HTML.**

```jsx tab
import { createRoot } from "react-dom/client";

const comment = '<img src="x" onerror="console.log(\'XSS ran!\')">';

function Comments() {
  return (
    <>
      <p id="safe">{comment}</p>                                         {/* escaped: shown as text */}
      <div id="unsafe" dangerouslySetInnerHTML={{ __html: comment }} />   {/* raw HTML: script runs */}
    </>
  );
}

const root = document.getElementById("root");
createRoot(root).render(<Comments />);
setTimeout(() => {
  console.log("safe text:", document.getElementById("safe").textContent);
}, 300);
```

```text tab=Output
XSS ran!
safe text: <img src="x" onerror="console.log('XSS ran!')">
```

**Other XSS holes in React apps:**

1. `href={userUrl}` with a `javascript:` URL — validate that user-supplied links start with `http:` or `https:`.
2. Directly setting `element.innerHTML` through a ref.
3. Rendering user-supplied HTML (rich text, Markdown) without sanitising it first (with a sanitiser such as DOMPurify, and on the server).
4. Server-rendered data embedded in a `<script>` tag without escaping.

## Interview Questions {#interview-questions}

#### How does React protect against XSS? What is dangerouslySetInnerHTML?

**React escapes every value placed in JSX with `{ }`, so text from users is shown as text and never run as HTML or script, which prevents most cross-site scripting (XSS); `dangerouslySetInnerHTML={{ __html: html }}` turns this protection off and inserts raw HTML, so it must only receive trusted or sanitised HTML.**

Explained above: [XSS Protection and dangerouslySetInnerHTML](#xss-protection-and-dangerouslysetinnerhtml)

## References {#references}

- [Dangerously setting the inner HTML](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html) — React documentation, accessed 2026-11-24
- [Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) — OWASP, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
