---
description: React notes on Prop Type Checking: Type-Checking Component Props.
updated: 2026-11-24
layout: concepts
---

### Type-Checking Component Props {#type-checking-component-props}

**Use TypeScript: describe each component's props with an interface, so that missing, misspelt or wrong props are compile-time errors with editor autocompletion; the old runtime `PropTypes` checks are ignored by React 19.**

```tsx
interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick: () => void;
}

function Button({ label, variant = "primary", onClick }: ButtonProps) {
  return (
    <button className={variant} onClick={onClick}>
      {label}
    </button>
  );
}

<Button label="Save" variant="danger" onClick={() => {}} />;
// error: Type '"danger"' is not assignable to type '"primary" | "secondary"'.
```

## Interview Questions {#interview-questions}

#### How do you type-check component props?

**Use TypeScript: describe each component's props with an interface, so that missing, misspelt or wrong props are compile-time errors with editor autocompletion; the old runtime `PropTypes` checks are ignored by React 19.**

Explained above: [Type-Checking Component Props](#type-checking-component-props)

## References {#references}

- [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) — React blog (removed `ReactDOM.render` and `propTypes`), accessed 2026-11-23
- [Using TypeScript](https://react.dev/learn/typescript) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
