---
description: React notes on Internationalization: Localising a React Application.
updated: 2026-11-24
layout: concepts
---

### Localising a React Application {#localising-a-react-application}

**Keep all user-facing text in translation files per language (keys → messages), load the active language, and render text through a translation function; format numbers, currencies and dates with the built-in `Intl` API so that they follow the user's locale. Libraries such as react-i18next or FormatJS add pluralisation and loading, but the core idea needs no package.**

```jsx tab
import { createContext, useContext } from "react";
import { createRoot } from "react-dom/client";

const messages = {
  en: { greeting: "Hello, {name}", total: "Total" },
  bn: { greeting: "নমস্কার, {name}", total: "মোট" },
};

const LocaleContext = createContext("en");

function useT() {
  const locale = useContext(LocaleContext);
  const t = (key, vars = {}) =>
    messages[locale][key].replace(/\{(\w+)\}/g, (_, v) => vars[v]);
  const money = (n) =>
    new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-US", {
      style: "currency",
      currency: "BDT",
    }).format(n);
  return { t, money };
}

function Summary() {
  const { t, money } = useT();
  return (
    <p>
      {t("greeting", { name: "Rahim" })} - {t("total")}: {money(1234.5)}
    </p>
  );
}

const root = document.getElementById("root");
createRoot(root).render(
  <>
    <LocaleContext value="en">
      <Summary />
    </LocaleContext>
    <LocaleContext value="bn">
      <Summary />
    </LocaleContext>
  </>
);

setTimeout(() => {
  console.log(
    [...root.querySelectorAll("p")].map((p) => p.textContent).join("\n")
  );
}, 50);
```

```text tab=Output
Hello, Rahim - Total: BDT 1,234.50
নমস্কার, Rahim - মোট: ১,২৩৪.৫০৳
```

**Also consider:** right-to-left languages (`dir="rtl"`), pluralisation rules (`Intl.PluralRules`), dates (`Intl.DateTimeFormat`), and setting the page's `lang` attribute; in Next.js, locale-based routing puts the language in the URL.

## Interview Questions {#interview-questions}

#### How do you localise a React application?

**Keep all user-facing text in translation files per language (keys → messages), load the active language, and render text through a translation function; format numbers, currencies and dates with the built-in `Intl` API so that they follow the user's locale. Libraries such as react-i18next or FormatJS add pluralisation and loading, but the core idea needs no package.**

Explained above: [Localising a React Application](#localising-a-react-application)

## References {#references}

- [Intl](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) — MDN Web Docs, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
