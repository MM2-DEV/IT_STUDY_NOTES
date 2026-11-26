---
description: React notes on Snapshot and Shallow Rendering: Snapshot Testing and Shallow Rendering.
updated: 2026-11-24
layout: concepts
---

### Snapshot Testing and Shallow Rendering {#snapshot-testing-and-shallow-rendering}

**A snapshot test saves the rendered output of a component to a file and fails when the output changes, which catches unexpected changes but also fails on every intended change and says nothing about behaviour; shallow rendering rendered a component only one level deep (without its children), a legacy approach from older tools that tests implementation details and is no longer recommended.**

| Basis | Snapshot test | Behaviour test |
| --- | --- | --- |
| What it checks | A snapshot test checks that the output did not change. | A behaviour test checks what the user can see and do. |
| On intended changes | A snapshot test fails and must be updated, which is easy to approve without reading. | A behaviour test keeps passing if the behaviour is the same. |
| Best use | Snapshot tests suit small, stable outputs, such as a formatted string or a small component. | Behaviour tests suit most component tests. |

**Full DOM rendering** (as with React Testing Library) renders the whole tree, including children, which is closer to what the user gets.

## Interview Questions {#interview-questions}

#### What are snapshot testing and shallow rendering?

**A snapshot test saves the rendered output of a component to a file and fails when the output changes, which catches unexpected changes but also fails on every intended change and says nothing about behaviour; shallow rendering rendered a component only one level deep (without its children), a legacy approach from older tools that tests implementation details and is no longer recommended.**

Explained above: [Snapshot Testing and Shallow Rendering](#snapshot-testing-and-shallow-rendering)

## References {#references}

- [React Testing Library: Introduction](https://testing-library.com/docs/react-testing-library/intro/) — Testing Library documentation (concepts), accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
