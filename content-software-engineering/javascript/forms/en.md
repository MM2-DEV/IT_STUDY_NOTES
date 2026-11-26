---
description: JavaScript notes on Forms: Form Validation.
updated: 2026-11-24
layout: concepts
---

### Form Validation {#form-validation}

**Use the browser's built-in constraint validation first — HTML attributes such as `required`, `type="email"`, `min`, `max` and `pattern` — and read the result in JavaScript with `checkValidity()`, `validity` and `validationMessage`; add custom rules with `setCustomValidity()` or a schema library, and always validate again on the server.**

```html tab
<form id="signup" novalidate>
  <input id="email" type="email" required value="not-an-email">
  <input id="age" type="number" min="18" value="15">
</form>
<script>
  const email = document.getElementById("email");
  const age = document.getElementById("age");
  console.log(
    email.checkValidity(),
    email.validity.typeMismatch,
    email.validationMessage,
  );
  console.log(age.checkValidity(), age.validity.rangeUnderflow);
  age.value = "20";
  console.log(
    age.checkValidity(),
    document.getElementById("signup").checkValidity(),
  );
  email.setCustomValidity("Please use your company email");
  console.log(email.validationMessage);
</script>
```

```text tab="Console output"
false true Please include an '@' in the email address. 'not-an-email' is missing an '@'.
false true
true false
Please use your company email
```

1. `validity` contains flags such as `valueMissing`, `typeMismatch`, `patternMismatch`, `rangeUnderflow`, `rangeOverflow` and `tooLong`.
2. `novalidate` on the form turns off the browser's pop-up messages so that you can show your own.
3. In the submit handler, call `event.preventDefault()`, validate, and send the data with `fetch`.
4. **Client-side validation is for user experience only**; it can be bypassed, so the server must validate everything again.

## Interview Questions {#interview-questions}

#### How do you validate a form with JavaScript?

**Use the browser's built-in constraint validation first — HTML attributes such as `required`, `type="email"`, `min`, `max` and `pattern` — and read the result in JavaScript with `checkValidity()`, `validity` and `validationMessage`; add custom rules with `setCustomValidity()` or a schema library, and always validate again on the server.**

Explained above: [Form Validation](#form-validation)

## References {#references}

- [Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
