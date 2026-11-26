---
description: Next.js notes on Dynamic Routes and Route Segments: Dynamic, Catch-All and Optional Catch-All Routes.
updated: 2026-11-24
layout: concepts
---

### Dynamic, Catch-All and Optional Catch-All Routes {#dynamic-catch-all-and-optional-catch-all-routes}

**A dynamic segment is a folder name in square brackets, `[slug]`, that matches any single value and passes it as a parameter; a catch-all segment `[...slug]` matches one or more segments as an array; an optional catch-all `[[...slug]]` also matches the route with no segments. Since Next.js 15, `params` is a promise that must be awaited.**

```tsx
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  return [{ slug: "hello-nextjs" }, { slug: "react-19" }];       // pre-render these at build time
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
```

```tsx
// app/docs/[[...slug]]/page.tsx
export default async function Docs({ params }: PageProps<"/docs/[[...slug]]">) {
  const { slug } = await params;                                   // /docs -> undefined
  return <p>{slug ? slug.join(" / ") : "Docs home"}</p>;
}
```

Requests to the running app (`next start`):

```text tab="Responses (simplified HTML)"
/about                 <h1>About</h1>
/docs                  <p>Docs home</p>
/docs/intro/setup      <p>intro / setup</p>
/shop/men/shirts       <p>men / shirts</p>
/dashboard/settings    <section><nav>Dashboard menu</nav><h1>Settings</h1></section>
/blog/react-19         <h1>Post: react-19</h1>
```

| Pattern | Matches | `params` |
| --- | --- | --- |
| `[slug]` | `[slug]` matches `/blog/a`. | `{ slug: "a" }` |
| `[...slug]` | `[...slug]` matches `/shop/a` and `/shop/a/b`, but not `/shop`. | `{ slug: ["a", "b"] }` |
| `[[...slug]]` | `[[...slug]]` matches `/docs`, `/docs/a` and `/docs/a/b`. | `{ slug: undefined }` for `/docs` |

**`generateStaticParams`** lists parameter values to pre-render at build time (SSG, shown with ● in the build output in [File-Based Routing and Project Structure](/software-engineering/nextjs/file-based-routing-and-project-structure)); without it, a dynamic route is rendered on request (ƒ).

## Interview Questions {#interview-questions}

#### What are dynamic, catch-all and optional catch-all routes?

**A dynamic segment is a folder name in square brackets, `[slug]`, that matches any single value and passes it as a parameter; a catch-all segment `[...slug]` matches one or more segments as an array; an optional catch-all `[[...slug]]` also matches the route with no segments. Since Next.js 15, `params` is a promise that must be awaited.**

Explained above: [Dynamic, Catch-All and Optional Catch-All Routes](#dynamic-catch-all-and-optional-catch-all-routes)

## References {#references}

- [Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) and [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
