---
description: React notes on Client-Side Routing.
updated: 2026-11-24
layout: concepts
---

### Client-Side Routing {#client-side-routing-2}

**React itself renders only components, so a single-page app needs a router to map URLs to components; client-side routing changes the URL with the browser's History API (`pushState`) and renders the matching component without reloading the page, and it listens to the `popstate` event so that the Back and Forward buttons work.**

```jsx tab do="click:#to-products,click:#to-product,wait:200"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

window.history.replaceState({}, "", "/"); // start the demo at the home page

// the core of every router
function useLocation() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop); // Back / Forward buttons
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const navigate = (to) => {
    window.history.pushState({}, "", to);
    setPath(to);
  };
  return [path, navigate];
}

function App() {
  const [path, navigate] = useLocation();
  const match = path.match(/^\/products\/(\d+)$/); // a dynamic route parameter
  const page =
    path === "/products" ? (
      <p>All products</p>
    ) : match ? (
      <p>Product {match[1]}</p>
    ) : (
      <p>Home</p>
    );
  console.log(
    "url:",
    path,
    "| page:",
    match
      ? `Product ${match[1]}`
      : path === "/products"
        ? "All products"
        : "Home"
  );
  return (
    <>
      <a
        id="to-products"
        href="/products"
        onClick={(e) => {
          e.preventDefault();
          navigate("/products");
        }}
      >
        Products
      </a>
      <a
        id="to-product"
        href="/products/42"
        onClick={(e) => {
          e.preventDefault();
          navigate("/products/42");
        }}
      >
        Product 42
      </a>
      {page}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
```

```text tab=Output
url: / | page: Home
url: /products | page: All products
url: /products/42 | page: Product 42
```

Libraries such as **React Router** (and the Next.js App Router) add on top of this: route definitions, nested routes and layouts, **route parameters** (`/products/:id`), **query parameters** (`useSearchParams`), programmatic navigation (`navigate("/login", { replace: true })`), data loading, and code splitting per route.

1. **Route parameters** identify a resource (`/products/42`); **query parameters** hold optional state such as filters and pages (`?sort=price&page=2`), and keeping them in the URL makes views shareable.
2. **`<Link>` vs `<a>`:** a router's `Link` renders an `<a>` but prevents the full page reload and navigates on the client (as the `onClick` above does); a plain `<a>` reloads the whole app. `NavLink` also marks the active link.
3. **`push` vs `replace`:** `push` adds a history entry (Back returns to it); `replace` swaps the current one — use it after login or for redirects so that Back does not return to the login page.
4. **BrowserRouter vs HashRouter:** clean URLs with the History API (the server must return the app for every route) versus `#/path` URLs that work on any static host.

## Interview Questions {#interview-questions}

#### Why does a React app need a router? How does client-side routing work?

**React itself renders only components, so a single-page app needs a router to map URLs to components; client-side routing changes the URL with the browser's History API (`pushState`) and renders the matching component without reloading the page, and it listens to the `popstate` event so that the Back and Forward buttons work.**

Explained above: [Client-Side Routing](#client-side-routing-2)

## References {#references}

- [History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) — MDN Web Docs (pushState, popstate), accessed 2026-11-24
- [React Router](https://reactrouter.com/) — React Router documentation (concepts only), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
