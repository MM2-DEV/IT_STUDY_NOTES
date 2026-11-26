---
description: Next.js notes on Server Actions: Server Actions and 'use server', Route Handlers vs Server Actions.
updated: 2026-11-24
layout: concepts
---

### Server Actions and "use server" {#server-actions-and-use-server}

**A Server Action is an `async` function marked with `"use server"` that runs on the server but can be called from the client — most often as a form's `action` — so a mutation needs no hand-written API route; Next.js sends a `POST` request behind the scenes and can return the updated UI and data in the same round trip.**

```ts tab="actions.ts"
"use server";
import { revalidatePath } from "next/cache";
import { todos } from "./data";

export type FormState = { error?: string; message?: string };

export async function addTodo(_prev: FormState, formData: FormData): Promise<FormState> {
  // 1. check the user here (session cookie) — a Server Action is a public POST endpoint
  const title = String(formData.get("title") ?? "").trim();   // 2. validate on the server
  if (title.length < 3) return { error: "Title needs at least 3 characters" };
  todos.push(title);                                           // 3. write to the database
  revalidatePath("/todos");                                    // 4. refresh the page data
  return { message: `Added "${title}"` };
}
```

```tsx tab="TodoForm.tsx"
"use client";
import { useActionState } from "react";
import { addTodo, type FormState } from "./actions";

export function TodoForm() {
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    addTodo,
    {}
  );
  return (
    <form action={formAction}>
      <input id="title" name="title" />
      <button id="add" disabled={isPending}>
        {isPending ? "Adding..." : "Add"}
      </button>
      {state.error && <p id="status">Error: {state.error}</p>}
      {state.message && <p id="status">{state.message}</p>}
    </form>
  );
}
```

```text tab="In the browser"
loaded       | status: (none) | list: Learn Server Actions
submit "ab"  | status: Error: Title needs at least 3 characters | list: Learn Server Actions
submit "Write notes" | status: Added "Write notes" | list: Learn Server Actions, Write notes
```

1. **`"use server"`** at the top of a file makes **every exported function** a Server Function callable from the client; inside an `async` function body it marks only that function. Without it, a function imported into a Client Component would be bundled and run in the browser.
2. **Security:** Server Actions are reachable by **direct POST requests**, not only through your form — always check authentication and authorisation, and validate every input, inside each action. Do not export helpers from a `"use server"` file.
3. **Benefits:** no manual API route, progressive enhancement (the form works before JavaScript loads), built-in pending state, and revalidation in one round trip. **Limits:** they are `POST` only, meant for mutations (not data fetching), and are not a public API for mobile apps or third parties.
4. **Optimistic UI:** `useOptimistic` shows the new item immediately while the action runs (see [Optimistic Updates and Server Synchronisation](/software-engineering/react/retries-authentication-and-synchronization#optimistic-updates-and-server-synchronisation)).

### Route Handlers vs Server Actions {#route-handlers-vs-server-actions}

**Use Server Actions for mutations triggered from your own Next.js UI (forms, buttons), and Route Handlers when you need a real HTTP endpoint: other clients (a mobile app, a partner), webhooks, `GET` APIs, file downloads, or a specific URL and status code. Server Actions cannot replace a public REST API.**

| Basis | Route Handler | Server Action |
| --- | --- | --- |
| Called by | A Route Handler is called by any HTTP client at a URL you choose. | A Server Action is called by your own React components (forms, transitions). |
| Methods | A Route Handler supports `GET`, `POST`, `PUT`, `PATCH`, `DELETE` and more. | A Server Action always uses `POST`. |
| Typical use | A Route Handler suits public APIs, webhooks, file downloads and third-party callbacks. | A Server Action suits form submissions and mutations followed by revalidation. |
| Response | A Route Handler returns any `Response` (JSON, file, stream, redirect). | A Server Action returns serialisable data and can revalidate or redirect. |

**Large application structure:** keep data access in a server-only `lib/` (or `services/`) layer; let Server Components read from it, Server Actions and Route Handlers call it for writes, and keep shared types in one place, so the same validation and authorisation run on every path.

## Interview Questions {#interview-questions}

#### What are Server Actions? What does "use server" do?

**A Server Action is an `async` function marked with `"use server"` that runs on the server but can be called from the client — most often as a form's `action` — so a mutation needs no hand-written API route; Next.js sends a `POST` request behind the scenes and can return the updated UI and data in the same round trip.**

Explained above: [Server Actions and "use server"](#server-actions-and-use-server)

#### Route Handlers vs Server Actions — can Server Actions replace REST APIs?

**Use Server Actions for mutations triggered from your own Next.js UI (forms, buttons), and Route Handlers when you need a real HTTP endpoint: other clients (a mobile app, a partner), webhooks, `GET` APIs, file downloads, or a specific URL and status code. Server Actions cannot replace a public REST API.**

Explained above: [Route Handlers vs Server Actions](#route-handlers-vs-server-actions)

## References {#references}

- [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) and [route.js](https://nextjs.org/docs/app/api-reference/file-conventions/route) — Next.js documentation, accessed 2026-11-24
- [Mutating Data (Server Functions)](https://nextjs.org/docs/app/getting-started/mutating-data) — Next.js documentation, accessed 2026-11-24
- ['use server'](https://react.dev/reference/rsc/use-server) and [useActionState](https://react.dev/reference/react/useActionState) — React documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
