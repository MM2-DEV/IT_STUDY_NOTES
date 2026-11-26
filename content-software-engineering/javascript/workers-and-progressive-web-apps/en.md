---
description: JavaScript notes on Workers and Progressive Web Apps: Web Workers and Service Workers.
updated: 2026-11-24
layout: concepts
---

### Web Workers and Service Workers {#web-workers-and-service-workers}

**A Web Worker** runs JavaScript in a background thread, separate from the main thread, so heavy calculations do not freeze the page; **a service worker** is a special worker that sits between the web app and the network, intercepting requests to provide offline support, caching and push notifications — the base of Progressive Web Apps (PWAs).

```html tab
<script>
  const code = `
    onmessage = (e) => {
      let sum = 0;
      for (let i = 1; i <= e.data; i++) sum += i;      // heavy work off the main thread
      postMessage(sum);
    };`;
  const worker = new Worker(
    URL.createObjectURL(new Blob([code], { type: "text/javascript" })),
  );
  worker.onmessage = (e) => {
    console.log("result from worker:", e.data);
    worker.terminate();
  };
  worker.postMessage(10_000_000);
  console.log("main thread is free while the worker calculates");
</script>
```

```text tab="Console output"
main thread is free while the worker calculates
result from worker: 50000005000000
```

| Basis | Web Worker | Service worker |
| --- | --- | --- |
| Purpose | A Web Worker runs heavy computation in the background. | A service worker acts as a network proxy for offline support, caching and push notifications. |
| Lifetime | A Web Worker lives as long as the page that created it. | A service worker lives independently of the page and can run when no page is open. |
| Communication | A Web Worker talks to the page with `postMessage`. | A service worker intercepts the page's `fetch` requests and also uses `postMessage`. |

**A Progressive Web App (PWA)** is a website that can be installed and work like a native app: it needs HTTPS, a web app **manifest** (name, icons) and a **service worker** for offline use.

## Interview Questions {#interview-questions}

#### What are Web Workers and service workers?

**A Web Worker** runs JavaScript in a background thread, separate from the main thread, so heavy calculations do not freeze the page; **a service worker** is a special worker that sits between the web app and the network, intercepting requests to provide offline support, caching and push notifications — the base of Progressive Web Apps (PWAs).

Explained above: [Web Workers and Service Workers](#web-workers-and-service-workers)

## References {#references}

- [Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) and [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
