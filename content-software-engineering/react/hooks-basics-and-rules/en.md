---
description: React notes on Hooks Basics and Rules: Hooks and Why They Were Introduced, The Rules of Hooks.
updated: 2026-11-24
layout: concepts
---

### Hooks and Why They Were Introduced {#hooks-and-why-they-were-introduced}

**Hooks are functions whose names start with `use` (`useState`, `useEffect`, `useContext` …) that let function components use React features such as state, side effects and context; they were introduced in React 16.8 so that logic could be written and reused without classes.**

1. **Before Hooks**, state and lifecycle needed class components, with confusing `this` binding.
2. **Related logic stays together:** one `useEffect` holds both the subscription and its clean-up, instead of being split across `componentDidMount` and `componentWillUnmount`.
3. **Reuse:** custom Hooks share stateful logic without the "wrapper hell" of HOCs and render props.
4. **Types:** built-in Hooks (state, effect, context, ref, performance, transition Hooks) and **custom Hooks** you write yourself.

### The Rules of Hooks {#the-rules-of-hooks}

**Call Hooks only at the top level of a function component or a custom Hook — never inside conditions, loops, nested functions or after an early return — and only from React functions, not from ordinary JavaScript functions.**

1. **Why:** React stores each component's Hook state in a list and matches it by **call order**; calling a Hook conditionally changes the order between renders and mixes up the state.
2. If you need a condition, put it **inside** the Hook (for example, inside the effect) rather than around it.
3. The ESLint plugin `eslint-plugin-react-hooks` (`rules-of-hooks` and `exhaustive-deps`) enforces the rules; Next.js and Vite templates enable it.

```jsx
function Profile({ userId }) {
  if (!userId) return null; // early return BEFORE a Hook: breaks the rule
  const [user, setUser] = useState(null);
  // Fix: call useState first, then return early.
}
```

## Interview Questions {#interview-questions}

#### What are Hooks, and why were they introduced?

**Hooks are functions whose names start with `use` (`useState`, `useEffect`, `useContext` …) that let function components use React features such as state, side effects and context; they were introduced in React 16.8 so that logic could be written and reused without classes.**

Explained above: [Hooks and Why They Were Introduced](#hooks-and-why-they-were-introduced)

#### What are the Rules of Hooks?

**Call Hooks only at the top level of a function component or a custom Hook — never inside conditions, loops, nested functions or after an early return — and only from React functions, not from ordinary JavaScript functions.**

Explained above: [The Rules of Hooks](#the-rules-of-hooks)

## References {#references}

- [Introducing Hooks](https://legacy.reactjs.org/docs/hooks-intro.html) and [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
