---
description: JavaScript notes on Loading Scripts: script, async and defer.
updated: 2026-11-24
layout: concepts
---

### script, async and defer {#script-async-and-defer}

**A normal `<script>` stops HTML parsing while it downloads and runs; `<script defer>` downloads in parallel and runs after the HTML is parsed, in document order; `<script async>` downloads in parallel and runs as soon as it arrives, interrupting parsing, in any order.**

| Basis | `<script>` | `<script async>` | `<script defer>` |
| --- | --- | --- | --- |
| Blocks HTML parsing | A normal script blocks parsing while downloading and running. | An async script blocks parsing only while it runs. | A deferred script never blocks parsing. |
| When it runs | A normal script runs immediately when the parser reaches it. | An async script runs as soon as it has downloaded. | A deferred script runs after the HTML is parsed, before `DOMContentLoaded`. |
| Order | Normal scripts run in document order. | Async scripts run in the order they finish downloading. | Deferred scripts run in document order. |

`<script type="module">` is deferred by default. **Best practice:** put scripts in `<head>` with `defer` (or as modules).

## Interview Questions {#interview-questions}

#### What is the difference between script, script async and script defer?

**A normal `<script>` stops HTML parsing while it downloads and runs; `<script defer>` downloads in parallel and runs after the HTML is parsed, in document order; `<script async>` downloads in parallel and runs as soon as it arrives, interrupting parsing, in any order.**

Explained above: [script, async and defer](#script-async-and-defer)

## References {#references}

- [Document: DOMContentLoaded event](https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event) — MDN Web Docs, accessed 2026-11-23
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj, accessed 2026-11-23
