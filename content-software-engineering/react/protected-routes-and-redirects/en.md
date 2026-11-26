---
description: React notes on Protected Routes and Redirects: Protected and Role-Based Routes.
updated: 2026-11-24
layout: concepts
---

### Protected and Role-Based Routes {#protected-and-role-based-routes}

**Wrap protected pages in a guard component that checks the current user: if there is no user, redirect to the login page (remembering where they wanted to go); if the user lacks the required role, show a "forbidden" page; otherwise render the page — and always enforce the same rules on the server, because the client can be bypassed.**

```jsx tab
import { createRoot } from "react-dom/client";

function RequireRole({ user, role, children }) {
  if (!user) return <p>Redirecting to /login?next=/admin</p>; // a router would use <Navigate replace />
  if (!user.roles.includes(role)) return <p>403 - You do not have access</p>;
  return children;
}

function AdminPage() {
  return <p>Admin dashboard</p>;
}

const root = document.getElementById("root");
createRoot(root).render(
  <>
    <RequireRole user={null} role="admin">
      <AdminPage />
    </RequireRole>
    <RequireRole user={{ name: "Karim", roles: ["user"] }} role="admin">
      <AdminPage />
    </RequireRole>
    <RequireRole user={{ name: "Nadia", roles: ["admin"] }} role="admin">
      <AdminPage />
    </RequireRole>
  </>
);

setTimeout(() => {
  console.log(
    [...root.querySelectorAll("p")].map((p) => p.textContent).join(" | ")
  );
}, 50);
```

```text tab=Output
Redirecting to /login?next=/admin | 403 - You do not have access | Admin dashboard
```

1. **Redirect after login:** save the requested path (`?next=/admin` or router state), and after a successful login navigate there with `replace`.
2. **Hide what users cannot use:** show buttons and menu items based on permissions (`can("orders.delete")`), but remember this is only UX.
3. **404 pages:** a catch-all route (`path="*"` in React Router, `not-found.tsx` in Next.js) renders a "Page not found" component.
4. In Next.js, check the session on the server (in the page, layout or Proxy) before rendering protected content.

## Interview Questions {#interview-questions}

#### How do you implement protected and role-based routes?

**Wrap protected pages in a guard component that checks the current user: if there is no user, redirect to the login page (remembering where they wanted to go); if the user lacks the required role, show a "forbidden" page; otherwise render the page — and always enforce the same rules on the server, because the client can be bypassed.**

Explained above: [Protected and Role-Based Routes](#protected-and-role-based-routes)

## References {#references}

- [React Router](https://reactrouter.com/) — React Router documentation (concepts only), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
