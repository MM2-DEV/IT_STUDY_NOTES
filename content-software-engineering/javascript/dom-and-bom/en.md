---
description: JavaScript notes on DOM and BOM: The DOM, querySelectorAll vs getElementsByClassName, The BOM vs the DOM, innerHTML, textContent and innerText, Attributes vs Properties, Reflow vs Repaint, MutationObserver and IntersectionObserver.
updated: 2026-11-24
layout: concepts
---

### The DOM {#the-dom}

**The DOM (Document Object Model)** is the browser's tree-shaped, in-memory representation of an HTML page, in which every element, attribute and piece of text is a node object; JavaScript reads and changes the page by finding these nodes and changing them through the DOM API, and the browser updates the screen.

```html tab
<h1 id="title">Orders</h1>
<ul id="list"><li class="item">Pen</li></ul>
<script>
  const title = document.getElementById("title"); // find
  title.textContent = "Today's orders"; // change text
  title.classList.add("highlight"); // change class
  title.style.color = "teal"; // change style

  const li = document.createElement("li"); // create
  li.className = "item";
  li.textContent = "Book";
  document.querySelector("#list").append(li); // insert

  console.log(title.outerHTML);
  console.log(
    [...document.querySelectorAll(".item")]
      .map((el) => el.textContent)
      .join(", "),
  );
  document.querySelector(".item").remove(); // remove
  console.log(document.querySelectorAll(".item").length);
</script>
```

```text tab="Console output"
<h1 id="title" class="highlight" style="color: teal;">Today's orders</h1>
Pen, Book
1
```

**The main DOM operations:**

1. **Find:** `getElementById`, `querySelector` (first match of a CSS selector), `querySelectorAll` (all matches), `closest` (nearest ancestor).
2. **Read and change content:** `textContent`, `innerHTML`, `value` (form fields).
3. **Change appearance:** `classList.add/remove/toggle`, `style.property`.
4. **Create and insert:** `createElement`, `append`, `prepend`, `before`, `after`.
5. **React to the user:** `addEventListener`.

The DOM is **not** part of the JavaScript language; it is a Web API provided by the browser (Node.js has no DOM). Libraries such as React change the DOM for you, in batches.

### querySelectorAll vs getElementsByClassName {#queryselectorall-vs-getelementsbyclassname}

**`querySelectorAll`** accepts any CSS selector and returns a **static** `NodeList` (a snapshot that does not change), while **`getElementsByClassName`** and `getElementsByTagName` return a **live** `HTMLCollection` that updates automatically when matching elements are added or removed.

```html tab
<ul id="list"><li class="item">A</li></ul>
<script>
  const live = document.getElementsByClassName("item"); // live HTMLCollection
  const staticList = document.querySelectorAll(".item"); // static NodeList (a snapshot)
  const li = document.createElement("li");
  li.className = "item";
  document.getElementById("list").append(li);
  console.log(live.length, staticList.length);
</script>
```

```text tab="Console output"
2 1
```

`getElementById` is the fastest way to find a single element by its `id`; `querySelector` is the most flexible.

### The BOM vs the DOM {#the-bom-vs-the-dom}

**The BOM (Browser Object Model)** is the set of objects the browser provides for working with the browser itself rather than the page — `window`, `location`, `history`, `navigator`, `screen`, timers and dialogs; **the DOM** (`window.document`) represents only the page's content.

| Basis | DOM | BOM |
| --- | --- | --- |
| Represents | The DOM represents the HTML document (the page content). | The BOM represents the browser window and its features. |
| Main object | The DOM's main object is `document`. | The BOM's main object is `window`. |

**`window` vs `document`:** `window` is the global object of the browser tab (it holds global variables, timers, `location` and `document` itself); `document` is one property of `window`, the root of the DOM tree.

### innerHTML, textContent and innerText {#innerhtml-textcontent-and-innertext}

**`innerHTML`** reads or writes the element's content **as HTML** (tags are parsed); **`textContent`** reads or writes **plain text**, including hidden elements; **`innerText`** returns only the text that is **visible**, as rendered with CSS. Never put untrusted input into `innerHTML`, because it can run an attacker's code (XSS).

```html tab
<div id="box"><p>Hello <b>world</b></p><p style="display:none">hidden</p></div>
<script>
  const box = document.getElementById("box");
  console.log(box.innerHTML);
  console.log(box.textContent);
  console.log(box.innerText);
  const userInput = '<img src="x" onerror="console.log(\'XSS ran!\')">';
  const safe = document.createElement("p");
  safe.textContent = userInput; // shown as text: safe
  box.append(safe);
  const unsafe = document.createElement("p");
  unsafe.innerHTML = userInput; // parsed as HTML: the attacker's code runs
  box.append(unsafe);
</script>
```

```text tab="Console output"
<p>Hello <b>world</b></p><p style="display:none">hidden</p>
Hello worldhidden
Hello world
XSS ran!
```

| Basis | `innerHTML` | `textContent` | `innerText` |
| --- | --- | --- | --- |
| Content type | `innerHTML` works with HTML markup. | `textContent` works with plain text. | `innerText` works with the visible, rendered text. |
| Security | `innerHTML` is dangerous with user input (XSS). | `textContent` is safe with user input. | `innerText` is safe with user input. |

**Rule:** use `textContent` to show user data; use `innerHTML` only with trusted markup, or sanitise it first (for example with DOMPurify). React escapes text by default for the same reason.

### Attributes vs Properties {#attributes-vs-properties}

**An attribute** is written in the HTML (`<input value="Rahim">`) and gives the element's **initial** value, while **a property** is a field of the DOM object (`input.value`) that holds the **current** value; for many attributes the property starts with the attribute's value, but after that they can differ.

```html tab
<input id="name" value="Rahim">
<script>
  const input = document.getElementById("name");
  input.value = "Karim"; // the current value (property) changes
  console.log(input.getAttribute("value"), input.value);
  input.setAttribute("data-role", "admin");
  console.log(input.dataset.role, input.getAttribute("data-role"));
</script>
```

```text tab="Console output"
Rahim Karim
admin admin
```

Attributes are always strings and are read with `getAttribute`/`setAttribute`; properties can be any type (`checked` is a boolean). Custom `data-*` attributes are available through the `dataset` property.

### Reflow vs Repaint {#reflow-vs-repaint}

**Reflow (layout)** is the browser recalculating the **position and size** of elements, which happens when something changes the geometry (width, height, adding elements, font size); **repaint** is redrawing pixels when only the **appearance** changes (colour, background, visibility). Reflow is much more expensive and always causes a repaint too.

**How to avoid unnecessary reflows:**

1. Change classes instead of many individual style properties.
2. Avoid reading layout values (`offsetHeight`, `getBoundingClientRect`) right after writing styles in a loop — this forces repeated synchronous reflows (**layout thrashing**). Read everything first, then write.
3. Build large blocks of new elements off the page (a `DocumentFragment`) and insert them once.
4. Animate `transform` and `opacity`, which the browser can do without reflow.

### MutationObserver and IntersectionObserver {#mutationobserver-and-intersectionobserver}

**`MutationObserver`** calls a callback when the DOM changes (elements added or removed, attributes or text changed), and **`IntersectionObserver`** calls a callback when an element enters or leaves the viewport (or another element); both replace inefficient polling and scroll listeners.

```html tab
<ul id="list"></ul>
<div style="height:3000px"></div>
<div id="footer">footer</div>
<script>
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      console.log("MutationObserver:", m.type, "added", m.addedNodes.length);
    }
  });
  mo.observe(document.getElementById("list"), { childList: true });
  document.getElementById("list").append(document.createElement("li"));

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      console.log(
        "IntersectionObserver:",
        entry.target.id,
        "visible =",
        entry.isIntersecting,
      );
    }
  });
  io.observe(document.getElementById("footer"));
  setTimeout(() => {
    document.getElementById("footer").scrollIntoView();
  }, 300);
</script>
```

```text tab="Console output"
MutationObserver: childList added 1
IntersectionObserver: footer visible = false
IntersectionObserver: footer visible = true
```

**Uses:**

1. `IntersectionObserver`: **lazy-loading** images, **infinite scrolling** (load more when a sentinel element at the bottom becomes visible), playing a video only when it is on screen, and analytics ("was the ad seen?").
2. `MutationObserver`: reacting to DOM changes made by third-party scripts, and building developer tools. Its callbacks are microtasks.

Call `disconnect()` when the observer is no longer needed, to avoid memory leaks.

## Interview Questions {#interview-questions}

#### What is the DOM, and how does JavaScript interact with it?

**The DOM (Document Object Model)** is the browser's tree-shaped, in-memory representation of an HTML page, in which every element, attribute and piece of text is a node object; JavaScript reads and changes the page by finding these nodes and changing them through the DOM API, and the browser updates the screen.

Explained above: [The DOM](#the-dom)

#### What is the difference between querySelectorAll and getElementsByClassName?

**`querySelectorAll`** accepts any CSS selector and returns a **static** `NodeList` (a snapshot that does not change), while **`getElementsByClassName`** and `getElementsByTagName` return a **live** `HTMLCollection` that updates automatically when matching elements are added or removed.

Explained above: [querySelectorAll vs getElementsByClassName](#queryselectorall-vs-getelementsbyclassname)

#### What is the BOM? What is the difference between the DOM and the BOM?

**The BOM (Browser Object Model)** is the set of objects the browser provides for working with the browser itself rather than the page — `window`, `location`, `history`, `navigator`, `screen`, timers and dialogs; **the DOM** (`window.document`) represents only the page's content.

Explained above: [The BOM vs the DOM](#the-bom-vs-the-dom)

#### What is the difference between innerHTML, textContent and innerText?

**`innerHTML`** reads or writes the element's content **as HTML** (tags are parsed); **`textContent`** reads or writes **plain text**, including hidden elements; **`innerText`** returns only the text that is **visible**, as rendered with CSS. Never put untrusted input into `innerHTML`, because it can run an attacker's code (XSS).

Explained above: [innerHTML, textContent and innerText](#innerhtml-textcontent-and-innertext)

#### What is the difference between an attribute and a property?

**An attribute** is written in the HTML (`<input value="Rahim">`) and gives the element's **initial** value, while **a property** is a field of the DOM object (`input.value`) that holds the **current** value; for many attributes the property starts with the attribute's value, but after that they can differ.

Explained above: [Attributes vs Properties](#attributes-vs-properties)

#### What is the difference between reflow and repaint?

**Reflow (layout)** is the browser recalculating the **position and size** of elements, which happens when something changes the geometry (width, height, adding elements, font size); **repaint** is redrawing pixels when only the **appearance** changes (colour, background, visibility). Reflow is much more expensive and always causes a repaint too.

Explained above: [Reflow vs Repaint](#reflow-vs-repaint)

#### What are MutationObserver and IntersectionObserver?

**`MutationObserver`** calls a callback when the DOM changes (elements added or removed, attributes or text changed), and **`IntersectionObserver`** calls a callback when an element enters or leaves the viewport (or another element); both replace inefficient polling and scroll listeners.

Explained above: [MutationObserver and IntersectionObserver](#mutationobserver-and-intersectionobserver)

## References {#references}

- [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) — MDN Web Docs, accessed 2026-11-23
- [Document.querySelectorAll()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll) and [HTMLCollection](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCollection) — MDN Web Docs (static vs live collections), accessed 2026-11-23
- [Node.textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) and [Element.innerHTML: security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations) — MDN Web Docs, accessed 2026-11-23
- [MutationObserver](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver) and [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — MDN Web Docs, accessed 2026-11-23
- [History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) — MDN Web Docs, accessed 2026-11-23
- [How browsers work: reflow and repaint](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
