---
description: React notes on Strict Mode: Strict Mode and Double Rendering.
updated: 2026-11-24
layout: concepts
---

### Strict Mode and Double Rendering {#strict-mode-and-double-rendering}

**`<StrictMode>` is a development-only tool that adds extra checks: it renders every component twice and runs every effect's setup → clean-up → setup an extra time, so that impure rendering and missing effect clean-ups show up as visible bugs; it also warns about deprecated APIs. It has no effect in production.**

```jsx tab
import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";

function Chat() {
  console.log("render");
  useEffect(() => {
    console.log("connect");
    return () => console.log("disconnect");
  }, []);
  return <p>chat</p>;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Chat />
  </StrictMode>
);
```

```text tab=Output
render
render
connect
disconnect
connect
```

1. **Double rendering** finds components that are not pure (for example, ones that change a variable outside themselves); React 19 shows the second render's logs dimmed in the browser console.
2. **Double effects** find effects without proper clean-up: a chat that connected twice without disconnecting would reveal a leak.
3. **Fix the cause, not the symptom:** write effects with clean-ups so that running them twice is harmless; do not try to "prevent" the second run with a ref.

## Interview Questions {#interview-questions}

#### What is Strict Mode? Why does it render components and run effects twice?

**`<StrictMode>` is a development-only tool that adds extra checks: it renders every component twice and runs every effect's setup → clean-up → setup an extra time, so that impure rendering and missing effect clean-ups show up as visible bugs; it also warns about deprecated APIs. It has no effect in production.**

Explained above: [Strict Mode and Double Rendering](#strict-mode-and-double-rendering)

## References {#references}

- [StrictMode](https://react.dev/reference/react/StrictMode) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
