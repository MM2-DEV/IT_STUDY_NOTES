---
description: Next.js notes on Images, Fonts and Scripts: Image Optimization with next/image, next/font and next/script.
updated: 2026-11-24
layout: concepts
---

### Image Optimization with next/image {#image-optimization-with-next-image}

**The `Image` component from `next/image` serves each image resized for the device (through `srcset` and the `/_next/image` endpoint), converted to a modern format such as WebP when the browser accepts it, lazy-loaded by default, and with fixed `width`/`height` (or `fill`) so the page does not shift while it loads; a statically imported image also gets its size and a blur placeholder automatically.**

```tsx
import Image from "next/image";
import photo from "../../../public/photo.jpg";   // static import: width, height and blur data are known

export default function Page() {
  return (
    <main>
      <Image
        id="hero"
        src={photo}
        alt="Gradient photo"
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
      />
      <Image
        id="thumb"
        src="/photo.jpg"
        alt="Thumbnail"
        width={320}
        height={213}
      />
    </main>
  );
}
```

```text tab="HTML (attributes)"
hero:  fetchPriority="high" loading="eager" width="1600" height="1067"  (+ blur placeholder as background)
thumb: <img id="thumb" alt="Thumbnail" loading="lazy" width="320" height="213" decoding="async" ...
       srcSet="/_next/image?url=%2Fphoto.jpg&amp;w=384&amp;q=75 1x, /_next/image?url=%2Fphoto.jpg&amp;w=640&amp;q=75 2x"
```

```text tab="Image responses"
Accept: image/avif,image/webp,*/*→ image/webp, 15708 bytes
Accept: image/webp,*/*→ image/webp, 15708 bytes
Accept: */*→ image/jpeg, 23316 bytes
original /photo.jpg: 118676 bytes (1600x1067)
```

1. **The hero (LCP) image** should not be lazy: use `loading="eager"` or `fetchPriority="high"` (or `preload`). **Version note:** the `priority` prop is deprecated since Next.js 16.
2. **Remote images** need their host listed in `images.remotePatterns` in `next.config`, and explicit `width`/`height` or `fill`.
3. **`sizes`** tells the browser how wide the image will be displayed, so it picks the smallest suitable file.

### next/font and next/script {#next-font-and-next-script}

**`next/font` downloads Google Fonts or loads local font files at build time and serves them from your own domain (no request to Google from the browser), preloads them and adjusts the fallback font's metrics so text does not shift when the font arrives; `next/script` loads third-party scripts with a strategy that keeps them from blocking the page.**

```tsx
import localFont from "next/font/local";

const heading = localFont({   // self-hosted at build time
  src: "./fonts/Heading.ttf",
  display: "swap"
});

export default function Page() {
  return <h1 className={heading.className}>Self-hosted heading font</h1>;
}
```

```text tab="HTML"
<link rel="preload" href="/_next/static/media/Heading-s.p.0h-2np2mwexpi.ttf" as="font" crossorigin="" type="font/ttf"/>
<h1 class="Z53x7W_className">Self-hosted heading font</h1>
```

| `next/script` strategy | When the script loads | Use it for |
| --- | --- | --- |
| `beforeInteractive` | It loads before any Next.js code and hydration (root layout only). | Use it only for critical scripts, such as a consent manager. |
| `afterInteractive` (default) | It loads early, after some hydration of the page. | Use it for analytics and tag managers. |
| `lazyOnload` | It loads during browser idle time. | Use it for chat widgets and social embeds. |
| `worker` (experimental) | It loads in a web worker. | Use it to move heavy third-party work off the main thread. |

## Interview Questions {#interview-questions}

#### How does next/image optimise images?

**The `Image` component from `next/image` serves each image resized for the device (through `srcset` and the `/_next/image` endpoint), converted to a modern format such as WebP when the browser accepts it, lazy-loaded by default, and with fixed `width`/`height` (or `fill`) so the page does not shift while it loads; a statically imported image also gets its size and a blur placeholder automatically.**

Explained above: [Image Optimization with next/image](#image-optimization-with-next-image)

#### How do next/font and next/script help?

**`next/font` downloads Google Fonts or loads local font files at build time and serves them from your own domain (no request to Google from the browser), preloads them and adjusts the fallback font's metrics so text does not shift when the font arrives; `next/script` loads third-party scripts with a strategy that keeps them from blocking the page.**

Explained above: [next/font and next/script](#next-font-and-next-script)

## References {#references}

- [Image Optimization](https://nextjs.org/docs/app/getting-started/images) and [Image component](https://nextjs.org/docs/app/api-reference/components/image) — Next.js documentation (`preload`, deprecated `priority`, formats), accessed 2026-11-24
- [Font Optimization](https://nextjs.org/docs/app/getting-started/fonts) — Next.js documentation, accessed 2026-11-24
- [Script component](https://nextjs.org/docs/app/api-reference/components/script) — Next.js documentation (loading strategies), accessed 2026-11-24
- [Web Vitals](https://web.dev/articles/vitals) — web.dev, Google, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
