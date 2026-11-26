---
description: JavaScript notes on Events and Propagation: Event Bubbling and Capturing, event.target vs event.currentTarget, Event Delegation, preventDefault() vs stopPropagation(), DOMContentLoaded vs load, Adding and Removing Event Listeners.
updated: 2026-11-24
layout: concepts
---

### Event Bubbling and Capturing {#event-bubbling-and-capturing}

**When an event happens on an element, it travels through the DOM in three phases: the capturing phase (from `window` down to the target), the target phase, and the bubbling phase (from the target back up to `window`). Event bubbling** means that handlers on the parent elements also run after the target's handler; **event capturing** means handlers registered with `{ capture: true }` run on the way down, before the target.

```html tab
<div id="outer"><div id="middle"><button id="btn">Click</button></div></div>
<script>
  const log = (label) => (e) => {
    console.log(
      label,
      "| target:",
      e.target.id,
      "| currentTarget:",
      e.currentTarget.id,
    );
  };
  for (const id of ["outer", "middle", "btn"]) {
    // capturing phase
    document
      .getElementById(id)
      .addEventListener("click", log(`capture ${id}`), true);
    document.getElementById(id).addEventListener("click", log(`bubble  ${id}`)); // bubbling phase
  }
  document.getElementById("btn").click();
</script>
```

```text tab="Console output"
capture outer | target: btn | currentTarget: outer
capture middle | target: btn | currentTarget: middle
capture btn | target: btn | currentTarget: btn
bubble  btn | target: btn | currentTarget: btn
bubble  middle | target: btn | currentTarget: middle
bubble  outer | target: btn | currentTarget: outer
```

Most events bubble; a few do not, such as `focus`, `blur`, `mouseenter` and `mouseleave` (use `focusin`/`focusout` when bubbling is needed).

### event.target vs event.currentTarget {#event-target-vs-event-currenttarget}

**`event.target`** is the element on which the event actually happened (the innermost element clicked), while **`event.currentTarget`** is the element whose listener is currently running; they are the same only at the target itself.

In the bubbling example, `target` is always `btn`, while `currentTarget` changes to `middle` and `outer` as the event bubbles up. In event delegation, `target` tells you which child was clicked and `currentTarget` is the parent with the listener. (`this` in a regular-function handler equals `currentTarget`.)

### Event Delegation {#event-delegation}

**Event delegation** is the technique of putting **one** event listener on a common parent instead of a listener on every child, and using `event.target` to find which child was acted on; it works because of event bubbling.

```html tab
<ul id="todo">
  <li data-id="1">Buy milk <button class="delete">x</button></li>
  <li data-id="2">Pay bill <button class="delete">x</button></li>
</ul>
<script>
  const todo = document.getElementById("todo");
  // ONE listener on the parent
  todo.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete");
    if (!btn) return; // ignore clicks elsewhere
    const item = btn.closest("li");
    console.log("delete item", item.dataset.id);
    item.remove();
  });
  const li = document.createElement("li"); // added later: still handled
  li.dataset.id = "3";
  li.innerHTML = 'New task <button class="delete">x</button>';
  todo.append(li);
  document.querySelector('[data-id="3"] .delete').click();
  document.querySelector('[data-id="1"] .delete').click();
  console.log("items left:", todo.children.length);
</script>
```

```text tab="Console output"
delete item 3
delete item 1
items left: 1
```

**Benefits:**

1. **Less memory:** one listener instead of hundreds (for example, a table with 1,000 rows).
2. **Dynamic elements:** children added later are handled automatically, without adding new listeners.
3. **Simpler clean-up:** only one listener to remove.

`e.target.closest(".delete")` finds the button even when the user clicks an icon inside it. React uses delegation internally: it attaches its listeners at the root container.

### preventDefault() vs stopPropagation() {#preventdefault-vs-stoppropagation}

**`preventDefault()`** stops the browser's **default action** for the event (following a link, submitting a form, checking a checkbox) but lets the event keep bubbling; **`stopPropagation()`** stops the event from **travelling** to other elements (parents) but does not cancel the default action.

```html tab
<div id="card"><a id="link" href="https://example.com">Open</a></div>
<script>
  document.getElementById("card").addEventListener("click", () => {
    console.log("card clicked");
  });
  const link = document.getElementById("link");
  link.addEventListener("click", (e) => {
    e.preventDefault(); // do not follow the link
    console.log("default prevented:", e.defaultPrevented);
  });
  link.click();
  // the card no longer hears it
  link.addEventListener("click", (e) => {
    e.stopPropagation();
  });
  link.click();
  console.log("still on the same page");
</script>
```

```text tab="Console output"
default prevented: true
card clicked
default prevented: true
still on the same page
```

| Basis | `preventDefault()` | `stopPropagation()` |
| --- | --- | --- |
| Stops | `preventDefault` stops the browser's default action. | `stopPropagation` stops the event from reaching other elements. |
| Typical use | `preventDefault` is used to handle a form submit with JavaScript instead of reloading the page. | `stopPropagation` is used to stop a click inside a modal from closing it through the backdrop's handler. |

`stopImmediatePropagation()` also stops the other listeners on the **same** element. In a handler set with `onclick`, `return false` is the same as `preventDefault()`. **Use `stopPropagation` sparingly**: it can break event delegation and analytics that rely on bubbling.

### DOMContentLoaded vs load {#domcontentloaded-vs-load}

**`DOMContentLoaded`** fires when the HTML has been completely parsed and the DOM tree is built (deferred scripts have run), without waiting for images and stylesheets; **`load`** fires on `window` later, when the whole page — images, stylesheets, iframes — has finished loading.

```html tab
<script>
  document.addEventListener("DOMContentLoaded", () => {
    console.log("DOMContentLoaded: HTML parsed, DOM ready");
  });
  window.addEventListener("load", () => {
    console.log("load: images, CSS and everything loaded");
  });
  console.log("script runs while parsing; body exists?", document.body !== null);
</script>
<body><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt=""></body>
```

```text tab="Console output"
script runs while parsing; body exists? false
DOMContentLoaded: HTML parsed, DOM ready
load: images, CSS and everything loaded
```

Use `DOMContentLoaded` (or a `defer` script) to start working with the DOM; use `load` only when you need images' sizes or every resource. A script in `<head>` without `defer` runs before the `<body>` exists, which is why `document.body` was `null`.

### Adding and Removing Event Listeners {#adding-and-removing-event-listeners}

**Add a listener with `element.addEventListener(type, handler, options)` and remove it with `removeEventListener(type, sameHandler)` — it must be the same function reference; listeners that are never removed keep their elements and closures in memory and keep running, causing memory leaks and duplicate handling.**

```html tab
<button id="btn">Save</button>
<script>
  const btn = document.getElementById("btn");
  const onSave = () => {
    console.log("saved");
  };
  btn.addEventListener("click", onSave);
  btn.click();
  btn.removeEventListener("click", onSave); // must be the SAME function reference
  btn.click();
  const controller = new AbortController();
  btn.addEventListener(
    "click",
    () => {
      console.log("with signal");
    },
    { signal: controller.signal },
  );
  btn.addEventListener(
    "click",
    () => {
      console.log("once only");
    },
    { once: true },
  );
  btn.click();
  controller.abort(); // removes every listener using this signal
  btn.click();
  console.log("done");
</script>
```

```text tab="Console output"
saved
with signal
once only
done
```

1. `removeEventListener("click", () => …)` with a **new** arrow function does nothing, because it is a different function.
2. `{ once: true }` removes the listener after its first call.
3. `{ signal }` with an `AbortController` removes many listeners with one `abort()` — convenient for clean-up.
4. `{ passive: true }` tells the browser that the handler will not call `preventDefault`, which makes scrolling smoother for `scroll`, `touchstart` and `wheel` listeners.
5. In React, add listeners to `window` or `document` in `useEffect` and remove them in its clean-up function.

## Interview Questions {#interview-questions}

#### What are event bubbling and event capturing?

**When an event happens on an element, it travels through the DOM in three phases: the capturing phase (from `window` down to the target), the target phase, and the bubbling phase (from the target back up to `window`). Event bubbling** means that handlers on the parent elements also run after the target's handler; **event capturing** means handlers registered with `{ capture: true }` run on the way down, before the target.

Explained above: [Event Bubbling and Capturing](#event-bubbling-and-capturing)

#### What is the difference between event.target and event.currentTarget?

**`event.target`** is the element on which the event actually happened (the innermost element clicked), while **`event.currentTarget`** is the element whose listener is currently running; they are the same only at the target itself.

Explained above: [event.target vs event.currentTarget](#event-target-vs-event-currenttarget)

#### What is event delegation, and why is it useful?

**Event delegation** is the technique of putting **one** event listener on a common parent instead of a listener on every child, and using `event.target` to find which child was acted on; it works because of event bubbling.

Explained above: [Event Delegation](#event-delegation)

#### What is the difference between preventDefault() and stopPropagation()?

**`preventDefault()`** stops the browser's **default action** for the event (following a link, submitting a form, checking a checkbox) but lets the event keep bubbling; **`stopPropagation()`** stops the event from **travelling** to other elements (parents) but does not cancel the default action.

Explained above: [preventDefault() vs stopPropagation()](#preventdefault-vs-stoppropagation)

#### What is the difference between DOMContentLoaded and load?

**`DOMContentLoaded`** fires when the HTML has been completely parsed and the DOM tree is built (deferred scripts have run), without waiting for images and stylesheets; **`load`** fires on `window` later, when the whole page — images, stylesheets, iframes — has finished loading.

Explained above: [DOMContentLoaded vs load](#domcontentloaded-vs-load)

#### How do you add and remove event listeners? Why is removing them important?

**Add a listener with `element.addEventListener(type, handler, options)` and remove it with `removeEventListener(type, sameHandler)` — it must be the same function reference; listeners that are never removed keep their elements and closures in memory and keep running, causing memory leaks and duplicate handling.**

Explained above: [Adding and Removing Event Listeners](#adding-and-removing-event-listeners)

## References {#references}

- [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) — MDN Web Docs, accessed 2026-11-23
- [Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) — MDN Web Docs (capturing, bubbling, delegation, target vs currentTarget), accessed 2026-11-23
- [EventTarget.addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) — MDN Web Docs (`once`, `passive`, `signal`), accessed 2026-11-23
- [Document: DOMContentLoaded event](https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
