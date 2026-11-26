---
description: Next.js notes on Internationalization: Internationalization in the App Router.
updated: 2026-11-24
layout: concepts
---

### Internationalization in the App Router {#internationalization-in-the-app-router}

**Put the locale in the URL with a dynamic segment (`app/[lang]/…`), list the supported locales in `generateStaticParams`, load the matching dictionary on the server, and use Proxy to redirect `/` to the user's preferred locale from the `Accept-Language` header or a cookie. Format numbers and dates with `Intl`. The Pages Router instead has a built-in `i18n` option in `next.config`.**

```ts tab="[lang]/dictionaries.ts"
const dictionaries = {
  en: {
    title: "Products",
    price: (n: number) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "BDT"
      }).format(n)
  },
  bn: {
    title: "পণ্য",
    price: (n: number) =>
      new Intl.NumberFormat("bn-BD", {
        style: "currency",
        currency: "BDT"
      }).format(n)
  },
};

export type Lang = keyof typeof dictionaries;
export const getDictionary = (lang: Lang) => dictionaries[lang];
```

```tsx tab="[lang]/page.tsx"
import { getDictionary, type Lang } from "./dictionaries";

export const dynamicParams = false;                                  // only the listed locales exist

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "bn" }];
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const t = getDictionary((await params).lang as Lang);            // dictionaries stay on the server
  return <h1>{t.title}: {t.price(1234.5)}</h1>;
}
```

```text tab="curl"
/en → 200 <h1>Products: BDT 1,234.50</h1>
/bn → 200 <h1>পণ্য: ১,২৩৪.৫০৳</h1>
/fr → 404
```

Set `<html lang>` per locale by placing the root layout inside `app/[lang]/`, and add `alternates.languages` metadata so search engines find each language version.

## Interview Questions {#interview-questions}

#### How do you internationalise a Next.js App Router app?

**Put the locale in the URL with a dynamic segment (`app/[lang]/…`), list the supported locales in `generateStaticParams`, load the matching dictionary on the server, and use Proxy to redirect `/` to the user's preferred locale from the `Accept-Language` header or a cookie. Format numbers and dates with `Intl`. The Pages Router instead has a built-in `i18n` option in `next.config`.**

Explained above: [Internationalization in the App Router](#internationalization-in-the-app-router)

## References {#references}

- [next.config.js](https://nextjs.org/docs/app/api-reference/config/next-config-js) — Next.js documentation, accessed 2026-11-24
- [Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) — Next.js documentation, accessed 2026-11-24
- [Internationalization](https://nextjs.org/docs/app/guides/internationalization) — Next.js documentation, accessed 2026-11-24
- [Next.js Interview Questions](https://www.greatfrontend.com/blog/next-js-interview-questions) — GreatFrontEnd, accessed 2026-11-24 (read through a reader proxy)
- [nextjs-interview-questions](https://github.com/mrhrifat/nextjs-interview-questions) — GitHub, mrhrifat, accessed 2026-11-24
