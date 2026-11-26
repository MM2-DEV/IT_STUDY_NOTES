---
description: React notes on Form Basics: Form Submission and Validation.
updated: 2026-11-24
layout: concepts
---

### Form Submission and Validation {#form-submission-and-validation}

**Handle the form's `onSubmit` (not the button's click), call `e.preventDefault()`, validate the values, show field errors, disable the submit button while sending, and then send the data; keep validation rules in one function (or a schema) so that they are easy to test and to share with the server.**

```jsx tab do="click:#submit,type:#email=rahim@example.com,type:#age=25,click:#submit,wait:200"
import { useState } from "react";
import { createRoot } from "react-dom/client";

// all rules in one place
function validate({ email, age }) {
  const errors = {};
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email";
  if (!(Number(age) >= 18)) errors.age = "You must be 18 or older";
  return errors;
}

function SignupForm() {
  const [values, setValues] = useState({ email: "", age: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const change = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });
  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length)
      return console.log("errors:", Object.values(found).join(" | "));
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 50)); // send to the API
    console.log("submitted:", JSON.stringify(values));
    setSubmitting(false);
  }
  return (
    <form noValidate onSubmit={handleSubmit}>
      <input id="email" name="email" value={values.email} onChange={change} />
      {errors.email && <p role="alert">{errors.email}</p>}
      <input id="age" name="age" value={values.age} onChange={change} />
      {errors.age && <p role="alert">{errors.age}</p>}
      <button id="submit" disabled={submitting}>
        Sign up
      </button>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<SignupForm />);
```

```text tab=Output
errors: Enter a valid email | You must be 18 or older
submitted: {"email":"rahim@example.com","age":"25"}
```

1. **Client-side validation** improves user experience; the **server must validate again**, because the client can be bypassed.
2. **When to validate:** on submit, and then on change or blur for fields that already have an error.
3. **Accessibility:** connect error messages to inputs (`aria-invalid`, `aria-describedby`, `role="alert"`).
4. In Next.js, a form can also post to a **Server Action**, which validates on the server (see [Server Actions](/software-engineering/nextjs/server-actions)).

## Interview Questions {#interview-questions}

#### How do you handle form submission and validation in React?

**Handle the form's `onSubmit` (not the button's click), call `e.preventDefault()`, validate the values, show field errors, disable the submit button while sending, and then send the data; keep validation rules in one function (or a schema) so that they are easy to test and to share with the server.**

Explained above: [Form Submission and Validation](#form-submission-and-validation)

## References {#references}

- [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state) and [input](https://react.dev/reference/react-dom/components/input) — React documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
