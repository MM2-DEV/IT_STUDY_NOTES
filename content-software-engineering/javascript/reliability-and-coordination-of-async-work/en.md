---
description: JavaScript notes on Reliability and Coordination of Async Work: Dependent API Requests, Retry Logic for Failing Requests, Shared State Without Redux, An App That Slows Down Over Hours.
updated: 2026-11-24
layout: concepts
---

### Dependent API Requests {#dependent-api-requests}

**Run them in sequence with `await` when the second request needs data from the first, and start every independent request at the same time (`Promise.all`), so that the page waits only as long as the dependency chain requires; handle errors for the chain with `try...catch`.**

```js tab
const api = {
  getUser: async () => ({ id: 7, teamId: 3 }),
  getTeam: async (teamId) => ({ id: teamId, name: "Platform" }),
  getNotifications: async () => ["n1", "n2"],
};
async function loadProfile() {
  // getTeam needs the user's teamId, so it must wait for getUser;
  // getNotifications is independent, so it starts at the same time as getUser.
  const notificationsPromise = api.getNotifications();
  const user = await api.getUser();
  const [team, notifications] = await Promise.all([
    api.getTeam(user.teamId),
    notificationsPromise,
  ]);
  return {
    user: user.id,
    team: team.name,
    notifications: notifications.length,
  };
}
loadProfile().then(console.log);
```

```text tab=Output
{ user: 7, team: 'Platform', notifications: 2 }
```

**Further points:** if the second request fails, decide whether to show partial data (`Promise.allSettled`) or an error; avoid **waterfalls** — chains of requests that could have been parallel; and when the dependency is always needed, consider an API endpoint (or a server component in Next.js) that returns both pieces of data in one response.

### Retry Logic for Failing Requests {#retry-logic-for-failing-requests}

**Retry only failures that are likely to be temporary (network errors, timeouts, 429 and 5xx responses), a limited number of times, with exponential backoff (a delay that doubles after each failure, plus random jitter), and give up with a clear error after the last attempt; never retry automatically on 4xx client errors.**

```js tab
async function retry(fn, { retries = 3, baseDelay = 100 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries) throw err; // give up
      const delay = baseDelay * 2 ** attempt; // 100, 200, 400 ms ...
      console.log(
        `attempt ${attempt + 1} failed (${err.message}), retrying in ${delay} ms`,
      );
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}
let calls = 0;
const flakyApi = async () => {
  calls++;
  if (calls < 3) throw new Error("503 Service Unavailable");
  return "data";
};
retry(flakyApi).then((d) => {
  console.log("success:", d, "after", calls, "calls");
});
```

```text tab=Output
attempt 1 failed (503 Service Unavailable), retrying in 100 ms
attempt 2 failed (503 Service Unavailable), retrying in 200 ms
success: data after 3 calls
```

1. **Exponential backoff** gives the server time to recover; add **jitter** (a small random amount) so that many clients do not retry at the same moment.
2. **Retry only safe requests** automatically: `GET` is safe; a `POST` that creates something needs an idempotency key, or it may be done twice.
3. Respect the server's `Retry-After` header on 429 and 503 responses.
4. Add a **timeout** to each attempt (`AbortSignal.timeout(ms)`), and show the user a "Try again" option after the final failure.
5. For a service that keeps failing, a **circuit breaker** stops calling it for a while.

### Shared State Without Redux {#shared-state-without-redux}

**Lift the state up to the nearest common parent and pass it down; for state needed in many places, use React Context (for low-frequency data such as the user or theme), a small store based on the observer pattern (or a library such as Zustand), a data-fetching cache for server data, and the URL for filters and pagination.**

```js tab
// A tiny shared store (the observer pattern) - the idea behind Redux and Zustand
function createStore(initialState) {
  let state = initialState;
  const listeners = new Set();
  return {
    getState: () => state,
    setState(update) {
      // immutable update
      state = {
        ...state,
        ...(typeof update === "function" ? update(state) : update),
      };
      listeners.forEach((listener) => {
        listener(state);
      });
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
const cartStore = createStore({ items: [], total: 0 });
const unsubscribe = cartStore.subscribe((s) => {
  console.log("header badge:", s.items.length, "items, total", s.total);
});
cartStore.setState((s) => ({
  items: [...s.items, "pen"],
  total: s.total + 20,
}));
cartStore.setState((s) => ({
  items: [...s.items, "book"],
  total: s.total + 350,
}));
unsubscribe();
cartStore.setState({ total: 0 });
console.log("final state:", cartStore.getState());
```

```text tab=Output
header badge: 1 items, total 20
header badge: 2 items, total 370
final state: { items: [ 'pen', 'book' ], total: 0 }
```

| Kind of shared state | Good tool |
| --- | --- |
| State used by a parent and a few children | Lifting state up and passing props is the simplest tool. |
| Rarely changing global data (user, theme, language) | React Context is a good tool for rarely changing global data. |
| Frequently changing client state used in many places (cart, editor state) | A store such as Zustand, or the `createStore` pattern with `useSyncExternalStore`, is a good tool. |
| Data from the server (lists, details) | A data-fetching cache such as TanStack Query or RTK Query is the right tool. |
| Filters, sorting, pagination, selected tab | The URL query string is a good place, because it is shareable. |

The React-specific trade-offs are covered in the React section.

### An App That Slows Down Over Hours {#an-app-that-slows-down-over-hours}

**A slowdown that grows over time almost always means a memory leak or unbounded growth: confirm it by watching memory over time in DevTools, find what keeps growing by comparing heap snapshots, and fix the cause — uncleared timers and listeners, growing caches or arrays, detached DOM nodes or subscriptions that are never closed.**

1. **Confirm:** use the Performance Monitor or the Memory panel and repeat normal usage; if the JS heap, DOM node count or listener count keeps rising and never drops after garbage collection, it is a leak.
2. **Find:** take heap snapshots before and after repeating an action, use the "Comparison" view, search for `Detached` DOM trees, and follow the **retainers** to the code that holds the objects (steps on [Finding Memory Leaks](/software-engineering/javascript/memory-and-garbage-collection#finding-memory-leaks)).
3. **Typical causes:**
   1. `setInterval` or polling that is never cleared, or that is started again on every navigation.
   2. Event listeners on `window`/`document` added repeatedly and never removed.
   3. Caches, logs or arrays (for example, received WebSocket messages) that only grow.
4. **Fix:** clear timers and remove listeners in clean-up functions, cap the size of caches and in-memory lists (keep only the last N items), and destroy third-party instances.
5. **Verify** that memory now stays flat over time, and add monitoring (for example, performance metrics in production) to catch regressions.

## Interview Questions {#interview-questions}

#### Two API requests depend on each other. How would you manage their execution?

**Run them in sequence with `await` when the second request needs data from the first, and start every independent request at the same time (`Promise.all`), so that the page waits only as long as the dependency chain requires; handle errors for the chain with `try...catch`.**

Explained above: [Dependent API Requests](#dependent-api-requests)

#### How would you handle API requests that fail intermittently? How would you implement retry logic?

**Retry only failures that are likely to be temporary (network errors, timeouts, 429 and 5xx responses), a limited number of times, with exponential backoff (a delay that doubles after each failure, plus random jitter), and give up with a clear error after the last attempt; never retry automatically on 4xx client errors.**

Explained above: [Retry Logic for Failing Requests](#retry-logic-for-failing-requests)

#### How would you manage shared state without Redux?

**Lift the state up to the nearest common parent and pass it down; for state needed in many places, use React Context (for low-frequency data such as the user or theme), a small store based on the observer pattern (or a library such as Zustand), a data-fetching cache for server data, and the URL for filters and pagination.**

Explained above: [Shared State Without Redux](#shared-state-without-redux)

#### How would you optimize a JavaScript application that becomes slow after running for several hours?

**A slowdown that grows over time almost always means a memory leak or unbounded growth: confirm it by watching memory over time in DevTools, find what keeps growing by comparing heap snapshots, and fix the cause — uncleared timers and listeners, growing caches or arrays, detached DOM nodes or subscriptions that are never closed.**

Explained above: [An App That Slows Down Over Hours](#an-app-that-slows-down-over-hours)

## References {#references}

- [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) — MDN Web Docs, accessed 2026-11-23
- [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) and [AbortSignal.timeout()](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static) — MDN Web Docs, accessed 2026-11-23
- [Retry-After](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After) — MDN Web Docs, accessed 2026-11-23
- [Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems) — Chrome DevTools documentation, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit (coding problems), accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (coding exercises), accessed 2026-11-23
