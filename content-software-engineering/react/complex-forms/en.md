---
description: React notes on Complex Forms: Dynamic, Conditional and Large Forms, Showing API Form Errors.
updated: 2026-11-24
layout: concepts
---

### Dynamic, Conditional and Large Forms {#dynamic-conditional-and-large-forms}

**Keep dynamic fields as an array in state, each item with a stable `id` used as the key, and add or remove items immutably; show conditional fields based on another field's value; and keep large forms fast by splitting them into sections or steps, keeping each field's state local, and using uncontrolled inputs read with `FormData` where possible.**

```jsx tab do="click:#add,click:#add,click:#remove-0,click:#read"
import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";

function PhoneFields() {
  const nextId = useRef(2); // a counter that survives renders
  const [phones, setPhones] = useState([{ id: 1, number: "017" }]);
  const [contactBy, setContactBy] = useState("sms");
  const add = () =>
    setPhones([...phones, { id: nextId.current++, number: "" }]);
  const remove = (id) => setPhones(phones.filter((p) => p.id !== id));
  return (
    <>
      {phones.map((p, i) => (
        <div key={p.id}>                                     {/* a stable id, not the index */}
          <input
            value={p.number}
            onChange={(e) =>
              setPhones(
                phones.map((x) =>
                  x.id === p.id ? { ...x, number: e.target.value } : x
                )
              )
            }
          />
          <button id={`remove-${i}`} onClick={() => remove(p.id)}>
            remove
          </button>
        </div>
      ))}
      <button id="add" onClick={add}>
        add phone
      </button>
      <select value={contactBy} onChange={(e) => setContactBy(e.target.value)}>
        <option value="sms">SMS</option>
        <option value="email">Email</option>
      </select>
      {contactBy === "sms" && <input placeholder="Best time for SMS" />}
      <button
        id="read"
        onClick={() =>
          console.log(
            "ids:",
            phones.map((p) => p.id).join(","),
            "| sms field shown:",
            contactBy === "sms"
          )
        }
      >
        read
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<PhoneFields />);
```

```text tab=Output
ids: 2,3 | sms field shown: true
```

**Pitfall:** `useState([{ id: counter++ }])` evaluates `counter++` on **every** render (only the first result is used), so IDs jump; keep the counter in a `useRef` or use `crypto.randomUUID()`.

**File uploads:** use `<input type="file">`, send a `FormData` object (not JSON) with `fetch`, validate type and size on the client and again on the server, and show progress with `XMLHttpRequest` upload events if needed. For large files, upload directly to storage with a pre-signed URL.

### Showing API Form Errors {#showing-api-form-errors}

**Map the server's field errors onto the form's error state — each field shows its own message — and show non-field errors in a general message above the form; agree on a consistent error format with the backend (for example `{ field: [messages] }`, as Django REST Framework returns).**

```jsx
async function handleSubmit(e) {
  e.preventDefault();
  const res = await fetch("/api/signup", {
    method: "POST",
    body: JSON.stringify(values),
  });
  if (res.status === 400) {
    const fieldErrors = await res.json(); // e.g. { email: ["Already registered"] }
    setErrors(
      Object.fromEntries(
        Object.entries(fieldErrors).map(([f, msgs]) => [f, msgs[0]])
      )
    );
    return;
  }
  if (!res.ok) setErrors({ form: "Something went wrong. Please try again." });
}
```

## Interview Questions {#interview-questions}

#### How do you handle dynamic fields, conditional fields and large forms?

**Keep dynamic fields as an array in state, each item with a stable `id` used as the key, and add or remove items immutably; show conditional fields based on another field's value; and keep large forms fast by splitting them into sections or steps, keeping each field's state local, and using uncontrolled inputs read with `FormData` where possible.**

Explained above: [Dynamic, Conditional and Large Forms](#dynamic-conditional-and-large-forms)

#### How do you show form errors returned by the API?

**Map the server's field errors onto the form's error state — each field shows its own message — and show non-field errors in a general message above the form; agree on a consistent error format with the backend (for example `{ field: [messages] }`, as Django REST Framework returns).**

Explained above: [Showing API Form Errors](#showing-api-form-errors)

## References {#references}

- [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state) and [input](https://react.dev/reference/react-dom/components/input) — React documentation, accessed 2026-11-24
- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — MDN Web Docs, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
