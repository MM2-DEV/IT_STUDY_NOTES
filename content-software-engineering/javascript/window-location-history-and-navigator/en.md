---
description: JavaScript notes on window, location, history and navigator: Reading and Changing the URL.
updated: 2026-11-24
layout: concepts
---

### Reading and Changing the URL {#reading-and-changing-the-url}

**Read the parts of the current URL from `location` (or parse any URL with the `URL` class and its `searchParams`), and change the URL without reloading with `history.pushState()` or `history.replaceState()`; setting `location.href` loads a new page.**

```html tab
<script>
  const url = new URL(
    "https://shop.example.com/products?category=books&page=2#reviews",
  );
  console.log(url.hostname, url.pathname, url.hash);
  console.log(url.searchParams.get("category"), url.searchParams.get("page"));
  url.searchParams.set("page", "3");
  console.log(url.toString());
  history.pushState({ page: 3 }, "", "?page=3"); // change the URL without reloading
  console.log(location.search, history.state.page);
</script>
```

```text tab="Console output"
shop.example.com /products #reviews
books 2
https://shop.example.com/products?category=books&page=3#reviews
?page=3 3
```

1. **Redirect:** `location.href = "/login"` (adds a history entry) or `location.replace("/login")` (does not, so the Back button skips it).
2. **`pushState`** adds a history entry; **`replaceState`** changes the current one. The `popstate` event fires when the user presses Back or Forward.

## Interview Questions {#interview-questions}

#### How do you read the URL and change it without reloading the page?

**Read the parts of the current URL from `location` (or parse any URL with the `URL` class and its `searchParams`), and change the URL without reloading with `history.pushState()` or `history.replaceState()`; setting `location.href` loads a new page.**

Explained above: [Reading and Changing the URL](#reading-and-changing-the-url)

## References {#references}

- [History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) and [URL](https://developer.mozilla.org/en-US/docs/Web/API/URL) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
