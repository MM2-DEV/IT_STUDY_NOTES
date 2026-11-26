---
description: React notes on Fragments and Portals.
updated: 2026-11-24
layout: concepts
---

### Fragments and Portals {#fragments-and-portals-2}

**A Fragment (`<>…</>` or `<Fragment key=…>`) groups several elements without adding an extra DOM node; a portal (`createPortal(children, domNode)`) renders children into a different DOM node — such as `document.body` — while they stay in the same place in the React tree, which is used for modals, tooltips and toasts.**

```jsx tab
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";

function Modal({ children }) {
  return createPortal(<div className="modal">{children}</div>, document.body); // rendered outside #root
}

function Page() {
  return (
    <div style={{ overflow: "hidden" }}>
      <>
        <h1>Orders</h1>
        <p>Fragment children, no wrapper</p>
      </>
      <Modal>Are you sure?</Modal>
    </div>
  );
}

const root = document.getElementById("root");
createRoot(root).render(<Page />);
setTimeout(() => {
  console.log(root.innerHTML);
  console.log(document.body.lastElementChild.outerHTML);
}, 50);
```

```text tab=Output
<div style="overflow: hidden;"><h1>Orders</h1><p>Fragment children, no wrapper</p></div>
<div class="modal">Are you sure?</div>
```

1. **Why Fragments:** they avoid extra `<div>`s that break CSS layouts (flex, grid, tables) and keep the DOM smaller; use `<Fragment key={id}>` when a list item returns several elements.
2. **Why portals:** a modal inside a parent with `overflow: hidden` or a `z-index` would be clipped or covered; a portal moves it to `body`. React events still bubble through the **React** tree, so a click in the modal reaches its React parents.

## Interview Questions {#interview-questions}

#### What are Fragments, and what are portals?

**A Fragment (`<>…</>` or `<Fragment key=…>`) groups several elements without adding an extra DOM node; a portal (`createPortal(children, domNode)`) renders children into a different DOM node — such as `document.body` — while they stay in the same place in the React tree, which is used for modals, tooltips and toasts.**

Explained above: [Fragments and Portals](#fragments-and-portals-2)

## References {#references}

- [Responding to Events](https://react.dev/learn/responding-to-events) — React documentation, accessed 2026-11-23
- [Rendering Lists](https://react.dev/learn/rendering-lists) — React documentation (keys), accessed 2026-11-23
- [Fragment](https://react.dev/reference/react/Fragment) and [createPortal](https://react.dev/reference/react-dom/createPortal) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
