---
description: React notes on React 19 Features: React 19 Features and Actions, The use() Hook.
updated: 2026-11-24
layout: concepts
---

### React 19 Features and Actions {#react-19-features-and-actions}

**React 19 adds Actions — async functions passed to transitions or to a form's `action` prop, with built-in pending states, errors and optimistic updates — together with the Hooks `useActionState`, `useFormStatus`, `useOptimistic` and `use`, Server Components and Server Functions as stable features, `ref` as a normal prop, `<Context>` as a provider, document metadata in components, and better hydration error messages.**

```jsx tab do="type:#name=Nadia,click:#save,wait:300"
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createRoot } from "react-dom/client";

// an Action: receives FormData
async function saveName(prevState, formData) {
  await new Promise((r) => setTimeout(r, 50));
  const name = formData.get("name");
  return name.length < 2
    ? { error: "Name is too short" }
    : { message: `Saved ${name}` };
}

function SubmitButton() {
  const { pending } = useFormStatus(); // status of the parent <form>
  return (
    <button id="save" disabled={pending}>
      {pending ? "Saving..." : "Save"}
    </button>
  );
}

function Profile() {
  const [state, formAction, isPending] = useActionState(saveName, {});
  console.log("pending:", isPending, "| state:", JSON.stringify(state));
  return (
    <form action={formAction}>
      <input id="name" name="name" />
      <SubmitButton />
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Profile />);
```

```text tab=Output
pending: false | state: {}
pending: true | state: {}
pending: false | state: {"message":"Saved Nadia"}
```

1. **`<form action={fn}>`:** React calls `fn` with the form's `FormData` when it is submitted, inside a transition, and resets uncontrolled fields after success.
2. **`useActionState(action, initialState)`** returns the action's latest result, a wrapped action and an `isPending` flag (it replaced the experimental `useFormState`).
3. **`useFormStatus()`** lets a child of a form (such as a submit button) read whether the form is submitting.
4. **`useOptimistic`** shows a temporary optimistic value while an action is running (example on [Optimistic Updates and Server Synchronisation](/software-engineering/react/retries-authentication-and-synchronization#optimistic-updates-and-server-synchronisation)).
5. **Server Functions** (`"use server"`) are actions that run on the server and can be passed to forms directly.

### The use() Hook {#the-use-hook}

**`use(resource)` reads the value of a promise or a context during rendering: with a promise, the component suspends until it resolves (showing the nearest `<Suspense>` fallback), and errors go to the nearest error boundary; unlike other Hooks, it can be called inside conditions and loops.**

```jsx tab do="wait:400"
import { Suspense, use } from "react";
import { createRoot } from "react-dom/client";

const userPromise = new Promise((resolve) =>
  setTimeout(() => {
    resolve({ name: "Rahim" });
  }, 200)
);

function UserName({ promise }) {
  const user = use(promise); // suspends until resolved
  console.log("rendered with", user.name);
  return <p>{user.name}</p>;
}

const root = document.getElementById("root");
createRoot(root).render(
  <Suspense fallback={<p>Loading user...</p>}>
    <UserName promise={userPromise} />
  </Suspense>
);

setTimeout(() => {
  console.log("shown:", root.textContent);
}, 50);
```

```text tab=Output
shown: Loading user...
rendered with Rahim
```

**Compared with `useEffect` + `fetch`:** there is no loading state to manage by hand and no effect waterfall; loading is handled by Suspense and errors by an error boundary. The promise must be created **outside** the component (for example, passed from a Server Component or a cache) — creating it during render would create a new promise on every render.

**Other React 19 changes:** `ref` is a normal prop for function components (no `forwardRef`), `<Context value={…}>` works as a provider, `<title>` and `<meta>` can be rendered in any component, and the **React Compiler** (a separate build tool, stable since 2025) adds memoisation automatically, reducing the need for `useMemo`, `useCallback` and `React.memo`.

## Interview Questions {#interview-questions}

#### What is new in React 19? What are Actions?

**React 19 adds Actions — async functions passed to transitions or to a form's `action` prop, with built-in pending states, errors and optimistic updates — together with the Hooks `useActionState`, `useFormStatus`, `useOptimistic` and `use`, Server Components and Server Functions as stable features, `ref` as a normal prop, `<Context>` as a provider, document metadata in components, and better hydration error messages.**

Explained above: [React 19 Features and Actions](#react-19-features-and-actions)

#### What is the use() Hook?

**`use(resource)` reads the value of a promise or a context during rendering: with a promise, the component suspends until it resolves (showing the nearest `<Suspense>` fallback), and errors go to the nearest error boundary; unlike other Hooks, it can be called inside conditions and loops.**

Explained above: [The use() Hook](#the-use-hook)

## References {#references}

- [React 19](https://react.dev/blog/2024/12/05/react-19) — React blog, accessed 2026-11-24
- [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot) — React documentation, accessed 2026-11-24
- [Server Components](https://react.dev/reference/rsc/server-components) — React documentation, accessed 2026-11-24
- [useActionState](https://react.dev/reference/react/useActionState), [useFormStatus](https://react.dev/reference/react-dom/hooks/useFormStatus) and [use](https://react.dev/reference/react/use) — React documentation, accessed 2026-11-24
- [React Compiler](https://react.dev/learn/react-compiler) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
