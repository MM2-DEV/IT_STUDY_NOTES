---
description: React notes on State Basics: State in React.
updated: 2026-11-24
layout: concepts
---

### State in React {#state-in-react}

**State is a component's memory: data that belongs to the component, changes over time (user input, fetched data, open/closed), and is updated only through its setter function, which tells React to re-render the component with the new value.**

1. Never change state directly (`count++` or `items.push(x)`); always call the setter with a **new** value or a new object/array.
2. State updates are **not applied immediately**: the new value appears in the next render.
3. Each component instance has its **own** state.
4. Keep state minimal: compute derived values (totals, filtered lists) during rendering instead of storing them.

`useState` in detail is on [useState](/software-engineering/react/usestate).

## Interview Questions {#interview-questions}

#### What is state in React?

**State is a component's memory: data that belongs to the component, changes over time (user input, fetched data, open/closed), and is updated only through its setter function, which tells React to re-render the component with the new value.**

Explained above: [State in React](#state-in-react)

## References {#references}

- [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
