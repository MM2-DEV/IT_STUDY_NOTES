---
description: React notes on Large Lists and Tables: Rendering Large Lists and Virtualisation, Optimising a Large AG Grid Table.
updated: 2026-11-24
layout: concepts
---

### Rendering Large Lists and Virtualisation {#rendering-large-lists-and-virtualisation}

**Do not render 10,000 DOM rows: use pagination or infinite loading where the UX allows, and otherwise virtualisation (windowing) — rendering only the rows visible in the scroll area plus a few extra, and replacing them as the user scrolls — with a library such as TanStack Virtual or react-window; also give rows stable keys and memoise row components.**

```jsx tab do="wait:100"
import { useState } from "react";
import { createRoot } from "react-dom/client";

const rows = Array.from({ length: 10_000 }, (_, i) => `Order #${i + 1}`);
const ROW_HEIGHT = 30,
  VIEW_HEIGHT = 300;

// a minimal windowing implementation
function VirtualList() {
  const [scrollTop, setScrollTop] = useState(0);
  const start = Math.floor(scrollTop / ROW_HEIGHT);
  const visible = rows.slice(
    start,
    start + Math.ceil(VIEW_HEIGHT / ROW_HEIGHT) + 1
  );
  return (
    <div
      id="list"
      style={{ height: VIEW_HEIGHT, overflowY: "auto" }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      <div style={{ height: rows.length * ROW_HEIGHT, position: "relative" }}>
        {visible.map((r, i) => (
          <div
            key={start + i}
            style={{
              position: "absolute",
              top: (start + i) * ROW_HEIGHT,
              height: ROW_HEIGHT,
            }}
          >
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

const root = document.getElementById("root");
createRoot(root).render(<VirtualList />);
setTimeout(() => {
  const list = document.getElementById("list");
  console.log(
    "rows in the DOM:",
    list.firstChild.childElementCount,
    "of",
    rows.length
  );
  list.scrollTop = 150_000;
  list.dispatchEvent(new Event("scroll"));
  setTimeout(() => {
    console.log(
      "after scrolling, first row:",
      list.firstChild.firstChild.textContent,
      "| rows in the DOM:",
      list.firstChild.childElementCount
    );
  }, 100);
}, 50);
```

```text tab=Output
rows in the DOM: 11 of 10000
after scrolling, first row: Order #5001 | rows in the DOM: 11
```

**Other techniques for big data:**

1. **Server-side pagination, filtering and sorting** — the browser receives only one page.
2. **Process data once:** build lookup `Map`s, memoise filtered and sorted results with `useMemo`.
3. **Keep the input responsive:** debounce filter inputs, and use `useDeferredValue` for the expensive list.

### Optimising a Large AG Grid Table {#optimising-a-large-ag-grid-table}

**AG Grid already virtualises rows and columns, so the main work is to feed it efficiently: give rows a stable ID (`getRowId`) so updates change only the affected rows, use transactions (`applyTransaction`) or immutable data instead of replacing all data, use the server-side or infinite row model for very large datasets, and keep cell renderers and value getters cheap.**

1. **`getRowId`:** lets the grid match rows between updates and keep selection and scroll position.
2. **Transactions:** `api.applyTransaction({ add, update, remove })` updates a few rows without re-creating the whole grid.
3. **Row models:** the client-side model holds all rows; the **server-side** or **infinite** row model loads blocks of rows on demand.
4. **Stable props:** memoise `columnDefs` and `defaultColDef` (`useMemo`) so the grid does not rebuild its columns on every render.
5. **Cheap cells:** avoid heavy React components in every cell; use `valueFormatter` for simple formatting.

## Interview Questions {#interview-questions}

#### How would you render 10,000 records efficiently? What is virtualisation?

**Do not render 10,000 DOM rows: use pagination or infinite loading where the UX allows, and otherwise virtualisation (windowing) — rendering only the rows visible in the scroll area plus a few extra, and replacing them as the user scrolls — with a library such as TanStack Virtual or react-window; also give rows stable keys and memoise row components.**

Explained above: [Rendering Large Lists and Virtualisation](#rendering-large-lists-and-virtualisation)

#### How do you optimise a large table with AG Grid?

**AG Grid already virtualises rows and columns, so the main work is to feed it efficiently: give rows a stable ID (`getRowId`) so updates change only the affected rows, use transactions (`applyTransaction`) or immutable data instead of replacing all data, use the server-side or infinite row model for very large datasets, and keep cell renderers and value getters cheap.**

Explained above: [Optimising a Large AG Grid Table](#optimising-a-large-ag-grid-table)

## References {#references}

- [Virtualize large lists with react-window](https://web.dev/articles/virtualize-long-lists-react-window) — web.dev, accessed 2026-11-23
- [TanStack Virtual](https://tanstack.com/virtual/latest) — TanStack documentation, accessed 2026-11-23
- [AG Grid: Row IDs](https://www.ag-grid.com/react-data-grid/row-ids/) and [Transaction Updates](https://www.ag-grid.com/react-data-grid/data-update-transactions/) — AG Grid documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
