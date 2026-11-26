---
description: Next.js notes on Metadata and SEO: Metadata API and SEO.
updated: 2026-11-24
layout: concepts
---

### Metadata API and SEO {#metadata-api-and-seo}

**Export a `metadata` object (static) or a `generateMetadata` function (dynamic, for example per blog post) from a `layout.tsx` or `page.tsx`; Next.js turns it into `<title>`, `<meta>`, Open Graph and canonical tags in the server HTML. Special files `sitemap.ts`, `robots.ts` and `opengraph-image` generate the rest. SEO also benefits from server-rendered HTML, fast pages and descriptive URLs.**

```tsx tab="app/layout.tsx"
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://shop.example.com"),
  title: {
    default: "Study Shop",
    template: "%s | Study Shop"   // children fill %s
  },
  description: "Pens, notebooks and ink.",
};
```

```tsx tab="blog/[slug]/page.tsx"
import type { Metadata } from "next";

export async function generateMetadata({
  params
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;                                   // e.g. load the post from the database
  return {
    title: `Post: ${slug}`,
    description: `Notes about ${slug}`,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `Post: ${slug}`,
      type: "article"
    },
  };
}
```

```text tab="HTML <head> of /blog/react-19"
<title>Post: react-19 | Study Shop</title>
<meta name="description" content="Notes about react-19"/>
<link rel="canonical" href="https://shop.example.com/blog/react-19"/>
<meta property="og:title" content="Post: react-19"/>
<meta property="og:description" content="Notes about react-19"/>
<meta property="og:type" content="article"/>
```

Sitemap and robots files are generated from code too:

```ts tab="app/sitemap.ts"
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = ["hello-nextjs", "react-19"];                      // e.g. from the database
  return [
    {
      url: "https://shop.example.com/",
      changeFrequency: "weekly",
      priority: 1
    },
    ...posts.map((slug) => ({ url: `https://shop.example.com/blog/${slug}` })),
  ];
}
```

```ts tab="app/robots.ts"
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/account/"
    },
    sitemap: "https://shop.example.com/sitemap.xml",
  };
}
```

```text tab="/sitemap.xml"
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>https://shop.example.com/</loc>
<changefreq>weekly</changefreq>
<priority>1</priority>
</url>
<url>
<loc>https://shop.example.com/blog/hello-nextjs</loc>
</url>
<url>
<loc>https://shop.example.com/blog/react-19</loc>
</url>
</urlset>
```

```text tab="/robots.txt"
User-Agent: *
Allow: /
Disallow: /account/

Sitemap: https://shop.example.com/sitemap.xml
```

1. **`/` without its own title** shows the default: `<title>Study Shop</title>`.
2. **Pages Router:** metadata is set with the `<Head>` component from `next/head` instead; the App Router does not use `next/head`.
3. **Analytics:** load the provider's script with `next/script` (`afterInteractive`) or report Web Vitals with `useReportWebVitals`.

## Interview Questions {#interview-questions}

#### How do you add metadata in the App Router? How does Next.js help SEO?

**Export a `metadata` object (static) or a `generateMetadata` function (dynamic, for example per blog post) from a `layout.tsx` or `page.tsx`; Next.js turns it into `<title>`, `<meta>`, Open Graph and canonical tags in the server HTML. Special files `sitemap.ts`, `robots.ts` and `opengraph-image` generate the rest. SEO also benefits from server-rendered HTML, fast pages and descriptive URLs.**

Explained above: [Metadata API and SEO](#metadata-api-and-seo)

## References {#references}

- [Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images), [generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [sitemap.xml](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) and [robots.txt](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
