---
description: React notes on Controlled and Uncontrolled Components: Controlled vs Uncontrolled Components.
updated: 2026-11-24
layout: concepts
---

### Controlled vs Uncontrolled Components {#controlled-vs-uncontrolled-components}

**In a controlled component, React state holds the input's value (`value` + `onChange`), so React is the single source of truth and every keystroke goes through your code; in an uncontrolled component, the DOM keeps the value, and you read it when needed with a ref or `FormData` (`defaultValue` sets only the initial value).**

```jsx tab do="type:#c=Hi,type:#u=Yo,click:#read"
import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";

function Forms() {
  const [name, setName] = useState(""); // controlled
  const cityRef = useRef(null); // uncontrolled
  return (
    <>
      <input
        id="c"
        value={name}
        onChange={(e) => setName(e.target.value.toUpperCase())}
      />
      <input id="u" defaultValue="Dhaka-" ref={cityRef} />
      <button
        id="read"
        onClick={() =>
          console.log(
            "controlled:",
            name,
            "| uncontrolled:",
            cityRef.current.value
          )
        }
      >
        read
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Forms />);
```

```text tab=Output
controlled: HI | uncontrolled: Dhaka-Yo
```

| Basis | Controlled | Uncontrolled |
| --- | --- | --- |
| Source of truth | In a controlled input, React state holds the value. | In an uncontrolled input, the DOM holds the value. |
| Props | A controlled input uses `value` and `onChange`. | An uncontrolled input uses `defaultValue` and a `ref` (or `FormData`). |
| Instant validation and formatting | A controlled input can validate or transform every keystroke (upper-casing above). | An uncontrolled input is read only when needed, such as on submit. |
| Re-renders | A controlled input re-renders on every keystroke. | An uncontrolled input does not re-render while typing. |
| Typical use | Controlled inputs are used for dynamic forms, live validation and dependent fields. | Uncontrolled inputs are used for simple forms, file inputs and React Hook Form. |

**Pitfall:** `value` without `onChange` makes a read-only input (React warns); switching between `value={undefined}` and a string switches between uncontrolled and controlled.

## Interview Questions {#interview-questions}

#### What is the difference between controlled and uncontrolled components?

**In a controlled component, React state holds the input's value (`value` + `onChange`), so React is the single source of truth and every keystroke goes through your code; in an uncontrolled component, the DOM keeps the value, and you read it when needed with a ref or `FormData` (`defaultValue` sets only the initial value).**

Explained above: [Controlled vs Uncontrolled Components](#controlled-vs-uncontrolled-components)

## References {#references}

- [input: controlling an input with a state variable](https://react.dev/reference/react-dom/components/input) — React documentation, accessed 2026-11-23
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
