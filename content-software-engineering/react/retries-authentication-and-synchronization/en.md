---
description: React notes on Retries, Authentication and Synchronization: Authentication, Token Refresh and Retries, Optimistic Updates and Server Synchronisation.
updated: 2026-11-24
layout: concepts
---

### Authentication, Token Refresh and Retries {#authentication-token-refresh-and-retries}

**Keep authentication in `HttpOnly` cookies where possible so the browser sends them automatically; if the API uses short-lived access tokens, handle it in one API wrapper around `fetch`, and on a 401 response refresh the token once — queueing other requests that fail at the same time — then retry the original request, and log the user out if the refresh fails. Retry other temporary failures (network, 503) a few times with exponential backoff.**

```js
let refreshPromise = null;

// one place for auth handling
async function apiFetch(url, options = {}) {
  let res = await fetch(url, { ...options, credentials: "include" });
  if (res.status === 401 && !options._retry) {
    refreshPromise ??= fetch("/auth/refresh", {
      method: "POST",
      credentials: "include",
    }).finally(() => {
      refreshPromise = null;
    });
    const refreshed = await refreshPromise; // all 401s wait for ONE refresh
    if (!refreshed.ok) throw new Error("Session expired"); // log the user out
    // retry once
    res = await fetch(url, {
      ...options,
      credentials: "include",
      _retry: true,
    });
  }
  return res;
}
```

1. **Where to store tokens:** an `HttpOnly`, `Secure`, `SameSite` cookie (not readable by JavaScript) is safer than `localStorage`, which any XSS script can read.
2. **Multiple simultaneous requests:** use `Promise.all` (or `allSettled` when partial results are acceptable) for independent requests.
3. **Security-sensitive code** (auth, token refresh) must be reviewed carefully; the backend must validate every token and permission.

### Optimistic Updates and Server Synchronisation {#optimistic-updates-and-server-synchronisation}

**An optimistic update changes the UI immediately as if the request had already succeeded, sends the request in the background, and rolls back (and shows an error) if it fails; it makes actions such as "like" or "mark as done" feel instant. React 19's `useOptimistic`, RTK Query and TanStack Query support it.**

```jsx tab do="click:#like,wait:300"
import { useOptimistic, useState, startTransition } from "react";
import { createRoot } from "react-dom/client";

const saveLike = () =>
  new Promise((_, reject) =>
    setTimeout(() => {
      reject(new Error("Network error"));
    }, 100)
  );

function LikeButton() {
  const [likes, setLikes] = useState(10); // confirmed server value
  const [optimisticLikes, addOptimistic] = useOptimistic(
    likes,
    (current, delta) => current + delta
  );
  console.log("showing", optimisticLikes, "| confirmed", likes);
  function like() {
    startTransition(async () => {
      addOptimistic(1); // show +1 immediately
      try {
        await saveLike();
        setLikes((l) => l + 1);
      } catch (e) {
        console.log("failed:", e.message, "- rolled back");
      }
    });
  }
  return (
    <button id="like" onClick={like}>
      ♥ {optimisticLikes}
    </button>
  );
}

createRoot(document.getElementById("root")).render(<LikeButton />);
```

```text tab=Output
showing 10 | confirmed 10
showing 11 | confirmed 10
failed: Network error - rolled back
showing 10 | confirmed 10
```

**Keeping the frontend in sync with the backend:** treat the server as the source of truth — invalidate and refetch after mutations (tags in RTK Query, query keys in TanStack Query), refetch on window focus or reconnect, poll or use WebSockets for live data, and update caches from mutation responses.

## Interview Questions {#interview-questions}

#### How do you handle authentication, token refresh and retries in API calls?

**Keep authentication in `HttpOnly` cookies where possible so the browser sends them automatically; if the API uses short-lived access tokens, handle it in one API wrapper around `fetch`, and on a 401 response refresh the token once — queueing other requests that fail at the same time — then retry the original request, and log the user out if the refresh fails. Retry other temporary failures (network, 503) a few times with exponential backoff.**

Explained above: [Authentication, Token Refresh and Retries](#authentication-token-refresh-and-retries)

#### What is an optimistic update? How do you keep the UI in sync with the server?

**An optimistic update changes the UI immediately as if the request had already succeeded, sends the request in the background, and rolls back (and shows an error) if it fails; it makes actions such as "like" or "mark as done" feel instant. React 19's `useOptimistic`, RTK Query and TanStack Query support it.**

Explained above: [Optimistic Updates and Server Synchronisation](#optimistic-updates-and-server-synchronisation)

## References {#references}

- [useOptimistic](https://react.dev/reference/react/useOptimistic) — React documentation, accessed 2026-11-24
- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — MDN Web Docs, accessed 2026-11-24
- [TanStack Query: Optimistic Updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates) — TanStack documentation, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
