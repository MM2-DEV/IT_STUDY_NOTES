---
description: JavaScript notes on Cookies and Web Storage: Cookies, localStorage and sessionStorage.
updated: 2026-11-24
layout: concepts
---

### Cookies, localStorage and sessionStorage {#cookies-localstorage-and-sessionstorage}

**Cookies** are small pieces of data (about 4 KB each) that are **sent to the server with every request** and can have an expiry date and security flags; **`localStorage`** stores larger data (about 5 MB per origin) in the browser **permanently** until it is deleted; **`sessionStorage`** stores data only **for one browser tab** until that tab is closed. Web Storage is never sent to the server automatically.

```html tab
<script>
  localStorage.clear();
  sessionStorage.clear();
  localStorage.setItem("theme", "dark"); // survives closing the browser
  sessionStorage.setItem("draft", "unsaved text"); // only for this tab
  localStorage.setItem("user", JSON.stringify({ id: 7, name: "Rahim" })); // strings only
  console.log(localStorage.getItem("theme"), sessionStorage.getItem("draft"));
  console.log(
    JSON.parse(localStorage.getItem("user")).name,
    localStorage.getItem("missing"),
  );
  localStorage.setItem("count", 5);
  console.log(typeof localStorage.getItem("count"));
  localStorage.removeItem("theme");
  console.log(localStorage.length);

  document.cookie = "lang=bn; max-age=3600; path=/; SameSite=Lax";
  document.cookie = "visits=3; path=/";
  console.log(document.cookie);
  const getCookie = (name) =>
    document.cookie
      .split("; ")
      .find((c) => c.startsWith(name + "="))
      ?.split("=")[1];
  console.log(getCookie("lang"));
  document.cookie = "visits=; max-age=0; path=/"; // delete: expire it
  console.log(document.cookie);
</script>
```

```text tab="Console output"
dark unsaved text
Rahim null
string
2
lang=bn; visits=3
bn
lang=bn
```

| Basis | Cookies | `localStorage` | `sessionStorage` |
| --- | --- | --- | --- |
| Capacity | A cookie holds about 4 KB. | `localStorage` holds about 5 MB per origin. | `sessionStorage` holds about 5 MB per origin. |
| Lifetime | A cookie lasts until its `Expires`/`Max-Age`, or until the browser closes for a session cookie. | `localStorage` lasts until it is deleted by code or by the user. | `sessionStorage` lasts until the tab is closed. |
| Sent to the server | Cookies are sent automatically with every request to their domain. | `localStorage` is never sent automatically. | `sessionStorage` is never sent automatically. |
| Accessible from JavaScript | Cookies are readable with `document.cookie`, unless they are `HttpOnly`. | `localStorage` is always readable by JavaScript on the page. | `sessionStorage` is always readable by JavaScript on the page. |
| Typical use | Cookies are used for sessions and authentication. | `localStorage` is used for preferences such as the theme. | `sessionStorage` is used for temporary data such as a form draft or wizard step. |

1. Web Storage stores **strings only**: store objects with `JSON.stringify` and read them with `JSON.parse` (the number `5` came back as the string `"5"`).
2. **Important cookie attributes:** `Expires`/`Max-Age` (lifetime), `Path` and `Domain` (where it is sent), `Secure` (HTTPS only), **`HttpOnly`** (not readable by JavaScript — protects against XSS), and **`SameSite`** (`Strict`, `Lax` or `None` — protects against CSRF).
3. **Security:** never store authentication tokens in `localStorage`, because any XSS script can read it; an `HttpOnly`, `Secure`, `SameSite` cookie set by the server is safer.

## Interview Questions {#interview-questions}

#### What is the difference between cookies, localStorage and sessionStorage?

**Cookies** are small pieces of data (about 4 KB each) that are **sent to the server with every request** and can have an expiry date and security flags; **`localStorage`** stores larger data (about 5 MB per origin) in the browser **permanently** until it is deleted; **`sessionStorage`** stores data only **for one browser tab** until that tab is closed. Web Storage is never sent to the server automatically.

Explained above: [Cookies, localStorage and sessionStorage](#cookies-localstorage-and-sessionstorage)

## References {#references}

- [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) and [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
