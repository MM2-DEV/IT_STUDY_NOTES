---
description: React notes on Structuring Large Applications and Component Libraries: Structuring a Large React Application, Scalable Component Libraries and Storybook.
updated: 2026-11-24
layout: concepts
---

### Structuring a Large React Application {#structuring-a-large-react-application}

**Organise code by feature (domain) rather than by file type: each feature folder contains its components, Hooks, API calls, types and tests, while truly shared UI components, utilities and configuration live in shared folders; features talk to each other through a small public interface, which keeps the code loosely coupled.**

```text
src/
├── app/                  routes, layouts, providers (or Next.js app/)
├── features/
│   ├── orders/
│   │   ├── components/   OrderTable.tsx, OrderFilters.tsx
│   │   ├── hooks/        useOrders.ts
│   │   ├── api.ts        RTK Query endpoints or fetch functions
│   │   ├── types.ts
│   │   └── index.ts      the feature's public exports
│   └── auth/
├── components/ui/        shared design-system components (Button, Modal, Table)
├── lib/                  API client, utilities, constants
└── hooks/                shared Hooks (useDebounce, useMediaQuery)
```

1. **Business logic** goes in Hooks and plain functions, not inside JSX, so it can be reused and tested.
2. **API services:** one API client (base URL, auth headers, error handling) and typed endpoint functions or RTK Query slices per feature.
3. **Avoid tight coupling:** pass data and callbacks through props, depend on small interfaces, avoid importing one feature's internals into another, and keep components unaware of where their data comes from.
4. **Consistency:** a design system, TypeScript, ESLint and Prettier, shared conventions, code review and tests.

### Scalable Component Libraries and Storybook {#scalable-component-libraries-and-storybook}

**Build small, accessible, well-typed components with a consistent API (props named the same way, `className` and `ref` forwarding, controlled and uncontrolled modes), base them on design tokens (colours, spacing, typography), document every state, and test them; Storybook is a tool for developing and documenting components in isolation, where each "story" shows one state of a component.**

1. **Design tokens and theming** (CSS variables) so that brand changes do not need component changes.
2. **Accessibility first:** keyboard support and ARIA, often by building on headless primitives (Radix, Base UI).
3. **Composable APIs:** compound components and slots instead of dozens of boolean props.
4. **Storybook:** stories for every variant and state, visual review by designers, interaction and accessibility checks, and visual regression tests.
5. **Distribution:** a shared package in a monorepo (or a published npm package) with versioning and a changelog, so all modules use the same components.

## Interview Questions {#interview-questions}

#### How do you structure a large React application?

**Organise code by feature (domain) rather than by file type: each feature folder contains its components, Hooks, API calls, types and tests, while truly shared UI components, utilities and configuration live in shared folders; features talk to each other through a small public interface, which keeps the code loosely coupled.**

Explained above: [Structuring a Large React Application](#structuring-a-large-react-application)

#### How do you build a scalable component library? What is Storybook?

**Build small, accessible, well-typed components with a consistent API (props named the same way, `className` and `ref` forwarding, controlled and uncontrolled modes), base them on design tokens (colours, spacing, typography), document every state, and test them; Storybook is a tool for developing and documenting components in isolation, where each "story" shows one state of a component.**

Explained above: [Scalable Component Libraries and Storybook](#scalable-component-libraries-and-storybook)

## References {#references}

- [Storybook: Why Storybook?](https://storybook.js.org/docs/get-started/why-storybook) — Storybook documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
