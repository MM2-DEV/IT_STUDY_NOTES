---
description: Next.js notes on Middleware and Proxy: Proxy: matcher, Redirects and Rewrites.
updated: 2026-11-24
layout: concepts
---

### Proxy: matcher, Redirects and Rewrites {#proxy-matcher-redirects-and-rewrites}

**Proxy — called Middleware before Next.js 16 — is a single `proxy.ts` file at the project root (next to `app/`) whose `proxy(request)` function runs on the server before a matched route is rendered; it can redirect, rewrite to another route, set headers or cookies, or respond directly. The exported `config.matcher` limits which paths it runs on.**

```ts
// proxy.ts — runs on the server before the matched routes are rendered
import { NextRequest, NextResponse } from "next/server";
import { decode } from "./lib/session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/old-blog/")) {                       // 1. redirect: the URL changes
    return NextResponse.redirect(
      new URL(pathname.replace("/old-blog/", "/blog/"), request.url),
      308
    );
  }
  if (pathname === "/promo") {                                    // 2. rewrite: the URL stays, other content
    return NextResponse.rewrite(new URL("/about", request.url));
  }
  if (pathname.startsWith("/account")) {                          // 3. optimistic auth check
    const session = decode(request.cookies.get("session")?.value);
    if (!session)
      return NextResponse.redirect(new URL(`/login?next=${pathname}`, request.url));
  }
  const response = NextResponse.next();                            // 4. continue, adding a header
  response.headers.set("x-proxy", "seen");
  return response;
}

export const config = {
  matcher: ["/old-blog/:path*", "/promo", "/account/:path*", "/about"],
};
```

```text tab="curl"
GET /old-blog/react-19 → 308 http://localhost:3411/blog/react-19
GET /promo             → 200 <h1>About</h1> (URL stays /promo)
GET /account/orders    → 307 http://localhost:3411/login?next=/account/orders
GET /about             → x-proxy: seen
GET /blog/react-19     → x-proxy header: 0 (not matched)
```

1. **Redirect vs rewrite:** a redirect tells the browser to go to a new URL (the address bar changes); a rewrite serves another route's content under the same URL (used for A/B tests, multi-tenant sites, locales).
2. **Uses:** optimistic authentication redirects, locale detection, bot or geo rules, security headers. Keep it fast: it runs on every matched request, including prefetches, so avoid database calls.
3. **Not a full security layer:** check authorisation again next to the data ([Protecting Routes and Data](/software-engineering/nextjs/protecting-routes-and-data)).
4. **Version notes:** `middleware.ts` is deprecated and renamed `proxy.ts` in v16 (a codemod migrates it), and Proxy runs on the **Node.js runtime** by default. The Pages-Router-era `_middleware.js` files (Next.js 12 beta) no longer exist.

## Interview Questions {#interview-questions}

#### What is Proxy (Middleware)? How do matcher, redirects and rewrites work?

**Proxy — called Middleware before Next.js 16 — is a single `proxy.ts` file at the project root (next to `app/`) whose `proxy(request)` function runs on the server before a matched route is rendered; it can redirect, rewrite to another route, set headers or cookies, or respond directly. The exported `config.matcher` limits which paths it runs on.**

Explained above: [Proxy: matcher, Redirects and Rewrites](#proxy-matcher-redirects-and-rewrites)

## References {#references}

- [proxy.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) and [Proxy](https://nextjs.org/docs/app/getting-started/proxy) — Next.js documentation, accessed 2026-11-24
- [redirect](https://nextjs.org/docs/app/api-reference/functions/redirect) and [redirects in next.config.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
