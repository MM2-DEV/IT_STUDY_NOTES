---
description: Next.js notes on Common Web Attacks: Preventing XSS, CSRF and SQL Injection.
updated: 2026-11-24
layout: concepts
---

### Preventing XSS, CSRF and SQL Injection {#preventing-xss-csrf-and-sql-injection}

**React escapes every value rendered as text, which blocks most XSS; Server Actions accept only `POST` and compare the `Origin` header with the host, which blocks most CSRF together with `SameSite` cookies; SQL injection is prevented with parameterised queries; and a Content Security Policy header tells the browser which scripts and resources it may load, limiting the damage if something slips through.**

```tsx tab="app/xss/page.tsx"
export default async function Page({ searchParams }: PageProps<"/xss">) {
  const { name } = await searchParams;
  return <p>Hello, {String(name ?? "")}</p>;              // React escapes text
}
```

```text tab="HTML for ?name=<script>alert(1)</script>"
<p>Hello, <!-- -->&lt;script&gt;alert(1)&lt;/script&gt;</p>
```

1. **XSS (cross-site scripting):** attacker script runs in your page. Avoid `dangerouslySetInnerHTML` with user input (sanitise it if you must), never put user input in `href="javascript:…"`, and keep tokens in HttpOnly cookies.
2. **CSRF (cross-site request forgery):** another site makes the user's browser send an authenticated request. Defences: `SameSite=Lax`/`Strict` cookies, no state changes on `GET`, the built-in Server Action origin check (`serverActions.allowedOrigins` for trusted proxies), and CSRF tokens for custom `POST` APIs used by forms.
3. **SQL injection:** never build SQL by string concatenation with user input; use parameterised queries or an ORM, and validate input.
4. **CSP:** the `Content-Security-Policy` header (set in Proxy or `next.config` headers, often with a per-request nonce) restricts script sources; also send `X-Content-Type-Options`, `Referrer-Policy` and HTTPS-only (HSTS) headers.

## Interview Questions {#interview-questions}

#### How do you prevent XSS, CSRF and SQL injection in a Next.js app? What is CSP?

**React escapes every value rendered as text, which blocks most XSS; Server Actions accept only `POST` and compare the `Origin` header with the host, which blocks most CSRF together with `SameSite` cookies; SQL injection is prevented with parameterised queries; and a Content Security Policy header tells the browser which scripts and resources it may load, limiting the damage if something slips through.**

Explained above: [Preventing XSS, CSRF and SQL Injection](#preventing-xss-csrf-and-sql-injection)

## References {#references}

- [Content Security Policy](https://nextjs.org/docs/app/guides/content-security-policy) — Next.js documentation, accessed 2026-11-24
- [Cross-Site Scripting](https://owasp.org/www-community/attacks/xss/), [CSRF](https://owasp.org/www-community/attacks/csrf) and [SQL Injection](https://owasp.org/www-community/attacks/SQL_Injection) — OWASP, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
