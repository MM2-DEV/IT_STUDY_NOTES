---
description: JavaScript notes on Security: Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), Prototype Pollution, Common JavaScript Security Vulnerabilities, Same-Origin Policy and CORS.
updated: 2026-11-24
layout: concepts
---

### Cross-Site Scripting (XSS) {#cross-site-scripting-xss}

**Cross-site scripting (XSS)** is an attack in which an attacker gets their own JavaScript to run in other users' browsers on your site — usually by submitting input (a comment, a name, a URL parameter) that the site later inserts into the page as HTML; the script can then steal cookies and tokens, act as the user, or change the page.

**Types:** **stored** XSS (the script is saved in the database and shown to every visitor), **reflected** XSS (the script is in a URL and reflected back in the response), and **DOM-based** XSS (the page's own JavaScript writes untrusted data into the DOM).

**Prevention:**

1. **Never insert untrusted data as HTML:** use `textContent` (or a framework such as React, which escapes values by default) instead of `innerHTML`, `outerHTML`, `insertAdjacentHTML` or `document.write`. The XSS demo is on [innerHTML, textContent and innerText](/software-engineering/javascript/dom-and-bom#innerhtml-textcontent-and-innertext).
2. **Sanitise** HTML that must be rendered (rich-text content) with a library such as DOMPurify; in React, `dangerouslySetInnerHTML` must receive only sanitised HTML.
3. **Never** pass user input to `eval`, `new Function`, `setTimeout("string")` or `javascript:` URLs.
4. Use a **Content Security Policy (CSP)** header that blocks inline and unknown scripts.
5. Store session tokens in **`HttpOnly`** cookies, so that a script cannot read them even if XSS happens.

### Cross-Site Request Forgery (CSRF) {#cross-site-request-forgery-csrf}

**Cross-site request forgery (CSRF)** is an attack in which a malicious website makes a logged-in user's browser send an unwanted request to another site (for example, "transfer money" or "change email"); it works because the browser automatically attaches that site's cookies to the request.

**Example:** a user is logged in to `bank.example`. They open `evil.example`, which contains a hidden form that posts to `bank.example/transfer`. The browser sends the bank's session cookie with it, so the bank sees a valid, authenticated request.

**Prevention:**

1. **`SameSite` cookies:** `SameSite=Lax` (the default in modern browsers) or `Strict` stop cookies from being sent with cross-site requests from other sites.
2. **CSRF tokens:** the server puts a random, secret token in each form, and rejects requests that do not send it back; another site cannot read it.
3. **Check the `Origin` or `Referer` header** on state-changing requests.
4. **Never change data with `GET` requests.**
5. Re-authentication for sensitive actions.

| Basis | XSS | CSRF |
| --- | --- | --- |
| What the attacker does | In XSS, the attacker runs their own script inside your site. | In CSRF, the attacker makes the user's browser send a request to your site from another site. |
| What it exploits | XSS exploits the site trusting user input. | CSRF exploits the site trusting the browser's cookies. |
| Main defence | XSS is prevented by escaping output, sanitising HTML and a CSP. | CSRF is prevented by `SameSite` cookies and CSRF tokens. |

### Prototype Pollution {#prototype-pollution}

**Prototype pollution** is a vulnerability in which an attacker sends data with a special key such as `__proto__`, and unsafe code (a recursive merge, clone or "set by path" function) writes that data into `Object.prototype`, so the injected property appears on **every** object in the application.

```js tab
function unsafeMerge(target, source) {
  for (const key in source) {
    if (typeof source[key] === "object" && source[key] !== null) {
      target[key] ??= {};
      unsafeMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
const attackerJson = '{"__proto__": {"isAdmin": true}}'; // e.g. from a request body
unsafeMerge({}, JSON.parse(attackerJson));
const someUser = {};
console.log("isAdmin on an unrelated object:", someUser.isAdmin);
delete Object.prototype.isAdmin; // undo the damage

function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue; // block dangerous keys
    }
    const value = source[key];
    target[key] =
      typeof value === "object" && value !== null
        ? safeMerge(target[key] ?? {}, value)
        : value;
  }
  return target;
}
safeMerge({}, JSON.parse(attackerJson));
console.log("after safeMerge:", {}.isAdmin);
const dict = Object.create(null); // no prototype at all
dict.__proto__ = "just a key";
console.log(Object.keys(dict));
```

```text tab=Output
isAdmin on an unrelated object: true
after safeMerge: undefined
[ '__proto__' ]
```

`target["__proto__"]` returns `Object.prototype`, so the merge wrote `isAdmin` there, and every object suddenly "is admin". **Prevention:** skip `__proto__`, `constructor` and `prototype` keys; use `Object.create(null)` or a `Map` for dictionaries built from user data; validate input against a schema; freeze `Object.prototype` in sensitive code; and keep libraries such as Lodash up to date.

### Common JavaScript Security Vulnerabilities {#common-javascript-security-vulnerabilities}

**The most common client-side vulnerabilities are XSS, CSRF, prototype pollution, sensitive data exposed in the browser, insecure dependencies, and trusting the client for checks that must be done on the server.**

1. **Exposed secrets:** API keys, tokens or passwords in front-end code or in `localStorage` — everything sent to the browser is public. In Next.js, only `NEXT_PUBLIC_` variables reach the browser.
2. **Client-only validation and authorisation:** hiding a button is not security; the server must check permissions on every request.
3. **Vulnerable dependencies:** run `npm audit`, update packages, and avoid unmaintained libraries.
4. **Clickjacking:** prevent your site from being framed with `X-Frame-Options` or CSP `frame-ancestors`.

### Same-Origin Policy and CORS {#same-origin-policy-and-cors}

**The same-origin policy** is a browser security rule that stops JavaScript on one origin (scheme + host + port) from reading responses from a different origin; **CORS (Cross-Origin Resource Sharing)** is the HTTP-header mechanism by which a server explicitly allows specific other origins to read its responses.

1. `https://app.example.com` and `https://api.example.com` are **different origins** (different hosts), and so are `http://` and `https://` versions of the same site, or different ports.
2. When the front end calls another origin, the browser sends an `Origin` header. If the response has `Access-Control-Allow-Origin: https://app.example.com` (or `*`), the browser lets the code read it; otherwise it blocks it with a CORS error.
3. For "non-simple" requests (methods such as `PUT` or `DELETE`, a JSON `Content-Type`, or custom headers such as `Authorization`), the browser first sends a **preflight** `OPTIONS` request to ask permission.
4. To send cookies cross-origin, the request needs `credentials: "include"`, and the server must reply with `Access-Control-Allow-Credentials: true` and a specific origin, not `*`.

**Key interview point:** CORS is enforced **by the browser** and configured **on the server**; it does not protect the server from other servers or tools such as `curl`. A CORS error is fixed on the API (or with a same-origin proxy), not in front-end code.

## Interview Questions {#interview-questions}

#### What is XSS, and how do you prevent it?

**Cross-site scripting (XSS)** is an attack in which an attacker gets their own JavaScript to run in other users' browsers on your site — usually by submitting input (a comment, a name, a URL parameter) that the site later inserts into the page as HTML; the script can then steal cookies and tokens, act as the user, or change the page.

Explained above: [Cross-Site Scripting (XSS)](#cross-site-scripting-xss)

#### What is CSRF?

**Cross-site request forgery (CSRF)** is an attack in which a malicious website makes a logged-in user's browser send an unwanted request to another site (for example, "transfer money" or "change email"); it works because the browser automatically attaches that site's cookies to the request.

Explained above: [Cross-Site Request Forgery (CSRF)](#cross-site-request-forgery-csrf)

#### What is prototype pollution, and how do you prevent it?

**Prototype pollution** is a vulnerability in which an attacker sends data with a special key such as `__proto__`, and unsafe code (a recursive merge, clone or "set by path" function) writes that data into `Object.prototype`, so the injected property appears on **every** object in the application.

Explained above: [Prototype Pollution](#prototype-pollution)

#### What are common JavaScript security vulnerabilities?

**The most common client-side vulnerabilities are XSS, CSRF, prototype pollution, sensitive data exposed in the browser, insecure dependencies, and trusting the client for checks that must be done on the server.**

Explained above: [Common JavaScript Security Vulnerabilities](#common-javascript-security-vulnerabilities)

#### What is the same-origin policy? What is CORS?

**The same-origin policy** is a browser security rule that stops JavaScript on one origin (scheme + host + port) from reading responses from a different origin; **CORS (Cross-Origin Resource Sharing)** is the HTTP-header mechanism by which a server explicitly allows specific other origins to read its responses.

Explained above: [Same-Origin Policy and CORS](#same-origin-policy-and-cors)

## References {#references}

- [Cross-site scripting (XSS)](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS) and [Cross-site request forgery (CSRF)](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF) — MDN Web Docs, accessed 2026-11-23
- [Prototype pollution](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution) — MDN Web Docs, accessed 2026-11-23
- [Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy) and [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) — MDN Web Docs, accessed 2026-11-23
- [Content Security Policy (CSP)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) — MDN Web Docs, accessed 2026-11-23
- [Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) — OWASP, accessed 2026-11-23
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [30 JavaScript Interview Questions for Developers](https://dev.to/akshaykurve/30-javascript-interview-questions-for-developers-explained-simply-26mi) — dev.to, accessed 2026-11-23
