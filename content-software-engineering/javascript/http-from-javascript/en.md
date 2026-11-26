---
description: JavaScript notes on HTTP from JavaScript: AJAX and fetch.
updated: 2026-11-24
layout: concepts
---

### AJAX and fetch {#ajax-and-fetch}

**AJAX (Asynchronous JavaScript and XML)** is the technique of sending HTTP requests from JavaScript in the background and updating part of the page with the response, without reloading the whole page; today it is done with the **`fetch()`** API (or libraries such as Axios), and the data is usually JSON rather than XML.

```js tab
const http = require("node:http");
// A tiny local API so the example runs anywhere
const server = http.createServer((req, res) => {
  if (req.url === "/api/users/1") {
    return res.end(JSON.stringify({ id: 1, name: "Rahim" }));
  }
  if (req.url === "/api/slow") {
    return setTimeout(() => {
      res.end("late");
    }, 1000);
  }
  if (req.method === "POST") {
    let body = "";
    req.on("data", (c) => {
      body += c;
    });
    return req.on("end", () => {
      res.writeHead(201);
      res.end(JSON.stringify({ created: JSON.parse(body) }));
    });
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`;

  const res = await fetch(`${base}/api/users/1`); // GET
  console.log(res.status, res.ok, await res.json());

  const missing = await fetch(`${base}/api/users/99`); // a 404 does NOT reject
  console.log(missing.status, missing.ok);

  // POST with a JSON body
  const created = await fetch(`${base}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Nadia" }),
  });
  console.log(created.status, await created.json());

  const controller = new AbortController(); // cancel a request
  setTimeout(() => {
    controller.abort();
  }, 100);
  try {
    await fetch(`${base}/api/slow`, { signal: controller.signal });
  } catch (e) {
    console.log(e.name);
  }

  server.close();
});
```

```text tab=Output
200 true { id: 1, name: 'Rahim' }
404 false
201 { created: { name: 'Nadia' } }
AbortError
```

**The most common `fetch` mistake:** `fetch` rejects only on a **network** failure; an HTTP error such as 404 or 500 **fulfils** the promise. Always check `response.ok` (status 200–299) and throw yourself:

```js
const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

| Basis | `XMLHttpRequest` (old AJAX) | `fetch()` |
| --- | --- | --- |
| API style | `XMLHttpRequest` uses events and callbacks (`onload`, `onerror`). | `fetch` returns promises and works with `async`/`await`. |
| HTTP errors | `XMLHttpRequest` reports the status in `xhr.status`. | `fetch` does not reject on 404 or 500; you must check `response.ok`. |
| Cancelling | `XMLHttpRequest` is cancelled with `xhr.abort()`. | `fetch` is cancelled with an `AbortController` signal. |

## Interview Questions {#interview-questions}

#### What is AJAX? How do you call an API with fetch?

**AJAX (Asynchronous JavaScript and XML)** is the technique of sending HTTP requests from JavaScript in the background and updating part of the page with the response, without reloading the whole page; today it is done with the **`fetch()`** API (or libraries such as Axios), and the data is usually JSON rather than XML.

Explained above: [AJAX and fetch](#ajax-and-fetch)

## References {#references}

- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — MDN Web Docs (checking `response.ok`), accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
