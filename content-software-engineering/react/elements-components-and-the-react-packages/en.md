---
description: React notes on Elements, Components and the React Packages: React Elements vs React Components, Function Components vs Class Components, React vs ReactDOM and Rendering an App.
updated: 2026-11-24
layout: concepts
---

### React Elements vs React Components {#react-elements-vs-react-components}

**A React element is a plain, immutable object that describes what to show (its `type` and `props`), created by JSX; a React component is a function (or class) that receives props and returns elements. Components produce elements, and React turns elements into DOM nodes.**

```jsx tab
function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}

const element = <Welcome name="Rahim" />;
console.log(typeof Welcome, typeof element);
console.log(element.type === Welcome, JSON.stringify(element.props));
```

```text tab=Output
function object
true {"name":"Rahim"}
```

| Basis | Element | Component |
| --- | --- | --- |
| What it is | An element is a plain object describing UI. | A component is a function or class that returns elements. |
| Created by | An element is created by JSX or `createElement`. | A component is written by the developer. |
| Changes | An element is immutable; a new one is made every render. | A component can hold state through Hooks. |

### Function Components vs Class Components {#function-components-vs-class-components}

**A function component is a plain function that returns JSX and uses Hooks for state and effects; a class component extends `React.Component`, keeps state in `this.state` and uses lifecycle methods. Function components are the modern standard; a class is still needed only for an error boundary.**

| Basis | Function component | Class component |
| --- | --- | --- |
| State | A function component uses `useState` / `useReducer`. | A class component uses `this.state` and `this.setState`. |
| Side effects | A function component uses `useEffect`. | A class component uses lifecycle methods such as `componentDidMount`. |
| Code | A function component is shorter and has no `this` problems. | A class component needs `this` and binding in handlers. |
| Reusing logic | A function component reuses logic with custom Hooks. | A class component uses HOCs and render props. |
| New features | New React features (Hooks, Server Components, Actions) are for function components. | Class components get no new features. |

### React vs ReactDOM and Rendering an App {#react-vs-reactdom-and-rendering-an-app}

**`react` contains the platform-independent core (components, elements, Hooks), and `react-dom` connects it to the browser DOM; an app is started with `createRoot(container).render(<App />)` from `react-dom/client` (React 18+), because the old `ReactDOM.render` was removed in React 19.**

```jsx tab
import { createRoot } from "react-dom/client";
import { version } from "react";

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<h1>Hello from React {version}</h1>);
setTimeout(() => {
  console.log(container.innerHTML);
  root.unmount(); // replaces the removed unmountComponentAtNode
  console.log("after unmount:", JSON.stringify(container.innerHTML));
}, 50);
```

```text tab=Output
<h1>Hello from React 19.3.0</h1>
after unmount: ""
```

They are separate packages so that the same core can drive other renderers, such as **React Native** (mobile) or `react-dom/server` (HTML on the server).

## Interview Questions {#interview-questions}

#### What is the difference between a React element and a React component?

**A React element is a plain, immutable object that describes what to show (its `type` and `props`), created by JSX; a React component is a function (or class) that receives props and returns elements. Components produce elements, and React turns elements into DOM nodes.**

Explained above: [React Elements vs React Components](#react-elements-vs-react-components)

#### What is the difference between function and class components?

**A function component is a plain function that returns JSX and uses Hooks for state and effects; a class component extends `React.Component`, keeps state in `this.state` and uses lifecycle methods. Function components are the modern standard; a class is still needed only for an error boundary.**

Explained above: [Function Components vs Class Components](#function-components-vs-class-components)

#### What is the difference between React and ReactDOM? How is an app rendered?

**`react` contains the platform-independent core (components, elements, Hooks), and `react-dom` connects it to the browser DOM; an app is started with `createRoot(container).render(<App />)` from `react-dom/client` (React 18+), because the old `ReactDOM.render` was removed in React 19.**

Explained above: [React vs ReactDOM and Rendering an App](#react-vs-reactdom-and-rendering-an-app)

## References {#references}

- [Quick Start](https://react.dev/learn), [Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx) and [Your First Component](https://react.dev/learn/your-first-component) — React documentation, accessed 2026-11-23
- [createRoot](https://react.dev/reference/react-dom/client/createRoot) and [Component](https://react.dev/reference/react/Component) — React documentation, accessed 2026-11-23
- [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) — React blog (removed `ReactDOM.render` and `propTypes`), accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
- [100 React Interview Questions](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
