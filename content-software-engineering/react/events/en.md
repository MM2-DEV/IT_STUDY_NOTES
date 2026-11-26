---
description: React notes on Events: React Event Handling and Synthetic Events, Passing Arguments to Event Handlers.
updated: 2026-11-24
layout: concepts
---

### React Event Handling and Synthetic Events {#react-event-handling-and-synthetic-events}

**React event props are camelCase and take a function (`onClick={handleClick}`), not a string, and you call `e.preventDefault()` instead of returning `false`; the handler receives a SyntheticEvent — React's cross-browser wrapper around the native event with the same interface — and React attaches listeners once at the root (event delegation).**

| Basis | HTML | React |
| --- | --- | --- |
| Name | HTML uses lowercase: `onclick`. | React uses camelCase: `onClick`. |
| Value | HTML takes a string of code: `onclick="save()"`. | React takes a function: `onClick={save}`. |
| Preventing default | In HTML, `return false` can prevent the default action. | In React, you must call `e.preventDefault()`. |
| Event object | HTML handlers receive the native event. | React handlers receive a SyntheticEvent (the native one is `e.nativeEvent`). |

### Passing Arguments to Event Handlers {#passing-arguments-to-event-handlers}

**Wrap the call in an arrow function, `onClick={() => remove(id)}`, so that it runs on click; writing `onClick={remove(id)}` calls the function immediately during rendering and passes its return value as the handler.**

```jsx tab do="click:#ok"
import { useState } from "react";
import { createRoot } from "react-dom/client";

function TodoItem({ id }) {
  const remove = (itemId, how) => console.log("remove", itemId, how);
  return (
    <>
      <button id="bad" onClick={remove(id, "(called while rendering!)")}>
        wrong
      </button>
      <button id="ok" onClick={() => remove(id, "(on click)")}>
        right
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<TodoItem id={7} />);
```

```text tab=Output
remove 7 (called while rendering!)
remove 7 (on click)
```

The wrong version ran while rendering, before any click; the right one ran only when the button was clicked.

## Interview Questions {#interview-questions}

#### How is event handling in React different from HTML? What are synthetic events?

**React event props are camelCase and take a function (`onClick={handleClick}`), not a string, and you call `e.preventDefault()` instead of returning `false`; the handler receives a SyntheticEvent — React's cross-browser wrapper around the native event with the same interface — and React attaches listeners once at the root (event delegation).**

Explained above: [React Event Handling and Synthetic Events](#react-event-handling-and-synthetic-events)

#### How do you pass an argument to an event handler? What is the onClick={handle()} mistake?

**Wrap the call in an arrow function, `onClick={() => remove(id)}`, so that it runs on click; writing `onClick={remove(id)}` calls the function immediately during rendering and passes its return value as the handler.**

Explained above: [Passing Arguments to Event Handlers](#passing-arguments-to-event-handlers)

## References {#references}

- [Responding to Events](https://react.dev/learn/responding-to-events) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
