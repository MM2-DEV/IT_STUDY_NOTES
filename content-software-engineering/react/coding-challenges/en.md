---
description: React notes on Coding Challenges: Common Live-Coding Challenges, Reusable Table with Sorting, Filtering and Pagination.
updated: 2026-11-24
layout: concepts
---

### Common Live-Coding Challenges {#common-live-coding-challenges}

**Most React coding rounds test the same few skills — state, effects with clean-up, lists with keys, controlled inputs, composition and performance — so know the key idea of each common challenge and practise building them without libraries.**

| Challenge | Key idea | Explained on |
| --- | --- | --- |
| Counter, toggle, tabs, accordion | `useState`, conditional rendering; compound components for tabs. | [Components and Composition](/software-engineering/react/components-and-composition) |
| Reusable modal | A portal to `document.body`, close on Escape and backdrop click, focus management. | [Fragments and Portals](/software-engineering/react/fragments-and-portals) |
| Debounced search, autocomplete with cancellation | `useDebounce` + `AbortController` in an effect; ignore stale responses. | [Cancellation and Race Conditions](/software-engineering/react/cancellation-and-race-conditions) |
| `useFetch`, `useDebounce` custom Hooks | State + effect + clean-up, returning `{ data, error, loading }`. | [Custom Hooks](/software-engineering/react/custom-hooks) |
| Pagination, infinite scrolling | Page state (in the URL); `IntersectionObserver` sentinel. | [Pagination and Infinite Scrolling](/software-engineering/react/pagination-and-infinite-scrolling) |
| Protected routes, permission-based component | A guard that checks the user and roles; the server checks too. | [Protected Routes and Redirects](/software-engineering/react/protected-routes-and-redirects) |
| Multi-step form | One state object, a step index, validation per step. | [Complex Forms](/software-engineering/react/complex-forms) |
| Shopping cart with Context | `useReducer` + Context provider + custom Hook. | [Prop Drilling and the Context API](/software-engineering/react/prop-drilling-and-the-context-api) |
| Optimistic updates | `useOptimistic` with rollback on failure. | [Optimistic Updates and Server Synchronisation](/software-engineering/react/retries-authentication-and-synchronization#optimistic-updates-and-server-synchronisation) |
| Rendering 10,000 records | Virtualisation (windowing). | [Large Lists and Tables](/software-engineering/react/large-lists-and-tables) |
| Reusable data table | Derived data with `useMemo`: filter → sort → paginate (below). | This page |

### Reusable Table with Sorting, Filtering and Pagination {#reusable-table-with-sorting-filtering-and-pagination}

**Keep the raw rows and the table's settings (filter text, sort column and direction, page) in state, and derive the visible rows during rendering — filter, then sort, then slice the current page — memoised with `useMemo`; make columns configurable through props so the same component works for any data.**

```jsx tab do="type:#filter=pen,click:#sort-price,click:#sort-price,wait:100"
import { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

function DataTable({ rows, columns, pageSize = 2 }) {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const [page, setPage] = useState(0);
  const visible = useMemo(() => {
    const q = filter.toLowerCase();
    const filtered = rows.filter((r) =>
      columns.some((c) => String(r[c.key]).toLowerCase().includes(q))
    );
    const sorted = sort.key
      ? [...filtered].sort(
          (a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * sort.dir
        )
      : filtered;
    return {
      total: sorted.length,
      rows: sorted.slice(page * pageSize, (page + 1) * pageSize),
    };
  }, [rows, columns, filter, sort, page, pageSize]);
  const toggleSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));
  console.log(
    `filter="${filter}" sort=${sort.key ?? "-"}${sort.dir > 0 ? "↑" : "↓"} ->`,
    visible.rows.map((r) => r.name).join(", "),
    `(${visible.total} match)`
  );
  return (
    <>
      <input
        id="filter"
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          setPage(0);
        }}
      />
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>
                <button id={`sort-${c.key}`} onClick={() => toggleSort(c.key)}>
                  {c.label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.rows.map((r) => (
            <tr key={r.id}>
              {columns.map((c) => (
                <td key={c.key}>{r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button disabled={page === 0} onClick={() => setPage(page - 1)}>
        prev
      </button>
      <button
        disabled={(page + 1) * pageSize >= visible.total}
        onClick={() => setPage(page + 1)}
      >
        next
      </button>
    </>
  );
}

const products = [
  { id: 1, name: "Pen", price: 20 },
  { id: 2, name: "Notebook", price: 120 },
  { id: 3, name: "Pencil", price: 10 },
  { id: 4, name: "Eraser", price: 15 },
];

createRoot(document.getElementById("root")).render(
  <DataTable
    rows={products}
    columns={[
      { key: "name", label: "Name" },
      { key: "price", label: "Price" },
    ]}
  />
);
```

```text tab=Output
filter="" sort=-↑ -> Pen, Notebook (4 match)
filter="p" sort=-↑ -> Pen, Pencil (2 match)
filter="pe" sort=-↑ -> Pen, Pencil (2 match)
filter="pen" sort=-↑ -> Pen, Pencil (2 match)
filter="pen" sort=price↑ -> Pencil, Pen (2 match)
filter="pen" sort=price↓ -> Pen, Pencil (2 match)
```

**Extensions interviewers ask for:** row selection (a `Set` of selected IDs), server-side mode (send filter/sort/page to the API instead of deriving locally), keeping the settings in the URL, and virtualisation for large data.

## Interview Questions {#interview-questions}

#### What are the common React live-coding challenges, and what is the key idea of each?

**Most React coding rounds test the same few skills — state, effects with clean-up, lists with keys, controlled inputs, composition and performance — so know the key idea of each common challenge and practise building them without libraries.**

Explained above: [Common Live-Coding Challenges](#common-live-coding-challenges)

#### How would you build a reusable table with sorting, filtering and pagination?

**Keep the raw rows and the table's settings (filter text, sort column and direction, page) in state, and derive the visible rows during rendering — filter, then sort, then slice the current page — memoised with `useMemo`; make columns configurable through props so the same component works for any data.**

Explained above: [Reusable Table with Sorting, Filtering and Pagination](#reusable-table-with-sorting-filtering-and-pagination)

## References {#references}

- [useEffect](https://react.dev/reference/react/useEffect) — React documentation (Questions 3 and 4), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-24 (read from an archived copy)
