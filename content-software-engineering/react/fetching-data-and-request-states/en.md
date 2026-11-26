---
description: React notes on Fetching Data and Request States: Calling an API with Loading, Success and Error States, fetch vs Axios.
updated: 2026-11-24
layout: concepts
---

### Calling an API with Loading, Success and Error States {#calling-an-api-with-loading-success-and-error-states}

**Fetch data in an effect (or, better, with a data-fetching library or a framework's server-side loading), keep the request's status explicit — idle, loading, success or error — render a different UI for each, and handle errors and empty results; centralise this in a custom Hook or library so that every screen behaves consistently.**

```jsx tab do="wait:300"
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

const fakeApi = (id) =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      id > 0
        ? resolve({ id, name: "Rahim" })
        : reject(new Error("User not found"));
    }, 50)
  );

function useUser(id) {
  const [state, setState] = useState({
    status: "loading",
    data: null,
    error: null,
  });
  useEffect(() => {
    let ignore = false;
    setState({ status: "loading", data: null, error: null });
    fakeApi(id)
      .then(
        (data) => !ignore && setState({ status: "success", data, error: null })
      )
      .catch(
        (error) => !ignore && setState({ status: "error", data: null, error })
      );
    return () => {
      ignore = true;
    };
  }, [id]);
  return state;
}

function UserCard({ id }) {
  const { status, data, error } = useUser(id);
  console.log(`user ${id}:`, status);
  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p role="alert">{error.message}</p>;
  return <p>{data.name}</p>;
}

createRoot(document.getElementById("root")).render(
  <>
    <UserCard id={1} />
    <UserCard id={-1} />
  </>
);
```

```text tab=Output
user 1: loading
user -1: loading
user 1: loading
user -1: loading
user 1: success
user -1: error
```

**In real applications** use TanStack Query or RTK Query (caching, retries, refetching, de-duplication) or fetch on the server (Next.js Server Components). **Common pitfalls:** no error or empty state, race conditions when the ID changes, fetching in a loop because of wrong effect dependencies, and request waterfalls.

### fetch vs Axios {#fetch-vs-axios}

**`fetch` is the built-in browser and Node.js API — it returns a promise, needs `res.json()`, and does not reject on HTTP errors such as 404 or 500; Axios is a library with a more convenient API: it parses JSON automatically, rejects on non-2xx statuses, supports interceptors, timeouts and upload progress, and works the same in older environments.**

| Basis | `fetch` | Axios |
| --- | --- | --- |
| Installation | `fetch` is built in. | Axios is an npm dependency. |
| JSON | `fetch` needs `await res.json()`. | Axios parses JSON into `res.data`. |
| HTTP errors | `fetch` resolves on 404/500, so you must check `res.ok`. | Axios rejects for non-2xx responses. |
| Interceptors | `fetch` has no interceptors; you write a wrapper. | Axios interceptors handle auth headers and token refresh centrally. |
| Upload progress and timeout | `fetch` needs `AbortSignal.timeout` and has no simple upload progress. | Axios has `timeout` and `onUploadProgress`. |

## Interview Questions {#interview-questions}

#### How do you call an API in React and handle loading, success and error states?

**Fetch data in an effect (or, better, with a data-fetching library or a framework's server-side loading), keep the request's status explicit — idle, loading, success or error — render a different UI for each, and handle errors and empty results; centralise this in a custom Hook or library so that every screen behaves consistently.**

Explained above: [Calling an API with Loading, Success and Error States](#calling-an-api-with-loading-success-and-error-states)

#### What is the difference between fetch and Axios?

**`fetch` is the built-in browser and Node.js API — it returns a promise, needs `res.json()`, and does not reject on HTTP errors such as 404 or 500; Axios is a library with a more convenient API: it parses JSON automatically, rejects on non-2xx statuses, supports interceptors, timeouts and upload progress, and works the same in older environments.**

Explained above: [fetch vs Axios](#fetch-vs-axios)

## References {#references}

- [Synchronizing with Effects: fetching data](https://react.dev/learn/synchronizing-with-effects#fetching-data) — React documentation, accessed 2026-11-24
- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — MDN Web Docs, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
