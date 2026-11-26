---
description: Next.js notes on Data Fetching Functions: getStaticProps vs getServerSideProps, getStaticPaths and fallback.
updated: 2026-11-24
layout: concepts
---

### getStaticProps vs getServerSideProps {#getstaticprops-vs-getserversideprops}

**Both are `async` functions exported from a page file that run only on the server and return the page's props: `getStaticProps` runs at build time (SSG) — and again in the background after `revalidate` seconds for ISR — while `getServerSideProps` runs on every request (SSR) and can read the request's cookies, headers and query. Either can return `notFound: true` or a `redirect` instead of props.**

```tsx tab="pages/index.tsx (SSG + ISR)"
// SSG (+ ISR): getStaticProps runs at build time, and again at most every 60 s
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";

export const getStaticProps = (async () => {
  return {
    props: { builtAt: new Date().toISOString() },
    revalidate: 60
  };
}) satisfies GetStaticProps<{ builtAt: string }>;

export default function Home({
  builtAt
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head><title>Home | Study Shop</title></Head>
      <p>Built at {builtAt}</p>
    </>
  );
}
```

```tsx tab="pages/ssr.tsx (SSR)"
// SSR: getServerSideProps runs on every request and can read the request
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";

export const getServerSideProps = (async ({ req, query }) => {
  const theme = req.cookies.theme ?? "light";
  if (query.old === "1")
    return { redirect: { destination: "/", permanent: false } };
  return { props: { theme, at: new Date().toISOString() } };
}) satisfies GetServerSideProps<{ theme: string; at: string }>;

export default function Page({
  theme,
  at
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return <p>Rendered at {at} with theme {theme}</p>;
}
```

```text tab="Build and responses (main elements)"
Route (pages)       Revalidate  Expire
┌ ● /                       1m      1y
├ ƒ /ssr

/               → <title data-next-head="">Home | Study Shop</title> <p>Built at 2026-11-23T19:03:01.859Z</p>
/ssr (cookie)   → <p>Rendered at 2026-11-23T19:03:16.965Z with theme dark</p>
/ssr?old=1      → 307 http://localhost:3413/
```

| Basis | `getStaticProps` | `getServerSideProps` |
| --- | --- | --- |
| When it runs | `getStaticProps` runs at build time (and on revalidation). | `getServerSideProps` runs on every request. |
| Request data | `getStaticProps` has no access to cookies or headers. | `getServerSideProps` can read `req`, `res`, cookies and the query. |
| Speed | A `getStaticProps` page is served from a cache or CDN, so it is fastest. | A `getServerSideProps` page waits for the server on each request. |
| App Router equivalent | A static Server Component that fetches data, with `revalidate` or `"use cache"`. | A dynamic Server Component that reads `cookies()`, `headers()` or `searchParams`. |

**Client-side fetching** in the Pages Router uses `useEffect` or a data library; **preview mode** (now **Draft Mode**, `draftMode`) lets editors see unpublished CMS content by rendering static pages at request time.

### getStaticPaths and fallback {#getstaticpaths-and-fallback}

**`getStaticPaths` lists which values of a dynamic route (`pages/posts/[id].tsx`) to pre-render at build time, and `fallback` decides what happens for other paths: `false` returns 404; `"blocking"` renders the page on the server on the first request, sends it only when it is ready (no loading page), then caches it as static; `true` immediately sends a fallback page (`router.isFallback`), generates the page in the background, then shows it and caches it.**

```tsx
import type { GetStaticPaths, GetStaticProps } from "next";
import { useRouter } from "next/router";

export const getStaticPaths = (async () => {
  return {
    paths: [{ params: { id: "1" } }],   // only post 1 is built
    fallback: "blocking"
  };
}) satisfies GetStaticPaths;

export const getStaticProps = (async ({ params }) => {
  if (params?.id === "9") return { notFound: true };              // missing data → 404
  return { props: { id: String(params?.id) } };
}) satisfies GetStaticProps<{ id: string }>;

export default function Post({ id }: { id: string }) {
  const router = useRouter();
  if (router.isFallback) return <p>Loading post...</p>;           // only used with fallback: true
  return <h1>Post {id}</h1>;
}
```

The same page was built three times, with `fallback: false` (`/strict`), `"blocking"` (`/blocking`) and `true` (`/fb`):

```text tab="First response, main element (curl)"
/strict/1    → 200 <h1>Post 1</h1>
/strict/2    → 404 <h1>Page not found</h1>
/blocking/1  → 200 <h1>Post 1</h1>
/blocking/2  → 200 <h1>Post 2</h1>
/blocking/9  → 404 <h1>Page not found</h1>
/fb/1        → 200 <h1>Post 1</h1>
/fb/2        → 200 <p>Loading post...</p>
```

```text tab="fallback: true in the browser"
browser, /fb/5 after load: <h1>Post 5</h1>
curl /fb/5 afterwards → <h1>Post 5</h1>
browser, /fb/9 after load: /fb/9 Page not found
```

1. **`"blocking"` does not serve anything immediately:** the first visitor waits for the server render, like SSR; later visitors get the cached static page (`x-nextjs-cache: HIT` on the second request to `/blocking/2`).
2. **`true`** shows the loading UI first, which is better for slow pages but needs the `isFallback` branch.
3. **App Router equivalent:** `generateStaticParams`; unlisted params are rendered on demand (like `"blocking"`) unless `dynamicParams = false` (like `false`).

## Interview Questions {#interview-questions}

#### What are getStaticProps and getServerSideProps? How do they differ?

**Both are `async` functions exported from a page file that run only on the server and return the page's props: `getStaticProps` runs at build time (SSG) — and again in the background after `revalidate` seconds for ISR — while `getServerSideProps` runs on every request (SSR) and can read the request's cookies, headers and query. Either can return `notFound: true` or a `redirect` instead of props.**

Explained above: [getStaticProps vs getServerSideProps](#getstaticprops-vs-getserversideprops)

#### What is getStaticPaths? What do fallback false, true and "blocking" do?

**`getStaticPaths` lists which values of a dynamic route (`pages/posts/[id].tsx`) to pre-render at build time, and `fallback` decides what happens for other paths: `false` returns 404; `"blocking"` renders the page on the server on the first request, sends it only when it is ready (no loading page), then caches it as static; `true` immediately sends a fallback page (`router.isFallback`), generates the page in the background, then shows it and caches it.**

Explained above: [getStaticPaths and fallback](#getstaticpaths-and-fallback)

## References {#references}

- [getStaticProps](https://nextjs.org/docs/pages/building-your-application/data-fetching/get-static-props), [getStaticPaths](https://nextjs.org/docs/pages/api-reference/functions/get-static-paths) and [getServerSideProps](https://nextjs.org/docs/pages/building-your-application/data-fetching/get-server-side-props) — Next.js documentation, accessed 2026-11-24
- [Draft Mode](https://nextjs.org/docs/pages/guides/draft-mode) — Next.js documentation (Pages Router), accessed 2026-11-24
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
