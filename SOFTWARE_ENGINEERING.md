# SOFTWARE ENGINEERING

Master topic list for the **Software Engineering** section of the website (`/software-engineering`): a hands-on, interview-focused path through professional software development, from HTML to cloud deployment and agentic software development with AI.

This section is separate from the Topics section. The Topics section explains theory for government IT examinations (for example, the SDLC models, normalization and the OSI model). This section teaches the **practical skills** a working developer uses and is asked about in job interviews. When a subject needs theory that the Topics section already covers, link to it instead of repeating it.

- Each **category** maps to a folder under `content-software-engineering/` (folder name shown next to the category heading).
- Each **topic** is one page: `content-software-engineering/<category>/<slug>/en.md`. The notes are in **English only**; there is no Bengali version for this section.
- Each **subtopic** is one section of the page. Subtopic titles must not contain " — " or backticks.
- After any change to this file, run `npm run se:sync`, which writes `content-software-engineering/<category>/category.json`.

## How Topics Are Written

Every topic is **practical**: little theory, a lot of working code, and the questions interviewers ask.

Each subtopic (`##` section) contains, in this order:

1. **Concept:** a short definition (shown in a definition box) and the explanation needed to use it. No history or background that is not needed in practice.
2. **Hands-on:** runnable code, commands or configuration, built up step by step, with the **real output** shown. Every program and command is run before it is published.
3. **Common mistakes:** the errors beginners make and how to avoid or fix them.
4. **Interview questions:** the questions interviewers commonly ask on the subtopic, each with a short model answer. Include practical "what happens if…" and "how would you debug…" questions, not only definitions.

After the subtopics, each topic ends with:

- `## Practice {#practice}`: one or more small, concrete tasks or a mini-project that uses the whole topic, with clear acceptance criteria.
- `## References {#references}`: the sources used.

**Sources.** Prefer the official documentation of each technology (for example MDN Web Docs, web.dev, react.dev, the Next.js, TypeScript, Python, Django, Django REST Framework, FastAPI, Node.js, NestJS, Go, PostgreSQL, Git, Docker, Kubernetes and GitHub documentation, the OWASP project and the AI providers' documentation). Use the reference websites in `REFERENCES.md` (GeeksforGeeks, TutorialsPoint, TpointTech, Programiz) to check interview-oriented coverage. Version-specific facts (commands, APIs, defaults) must be checked against the current official documentation, and the version used must be stated.

## Interview-Preparation Format (JavaScript, TypeScript, React and Next.js)

From 2026-11-23 the categories **4. JavaScript**, **5. TypeScript**, **6. React** and **7. Next.js** are written as a complete **interview-preparation** section. They replace the format above for these four categories.

- **Question banks.** The questions come from the question bank of each technology: `references/software_engineering/javascript.md`, `typescript.md`, `react.md` and `nextjs.md`. The banks are compiled from the owner's list (`references/software_engineering/content.md`), the owner's notes (`Su_ToolKIT.pdf`) and the interview websites listed in `content.md`.
- **Which questions (owner's rule):** include only **conceptual questions and the questions that are important in interviews**, each with a complete answer. Always keep the owner's own `content.md` questions. Leave out low-priority trivia, legacy or obsolete APIs, opinion questions and questions that belong to another technology (link to that technology's page instead).
- **Pages.** One page (topic) per group of related questions. Each `##` subtopic is a cluster of closely related questions; each question is a `###` heading written as the question itself.
- **JavaScript layout (owner's request, 2026-11-24).** JavaScript has no group level: every topic sits directly under the category, with no subtopics in the sidebar. A topic page has `layout: concepts` in its frontmatter and contains:
  1. **Concept notes:** one `### Concept {#id}` heading per concept (a larger concept may use numbered `#### 1. Part` sub-headings, each with a definition, numbered points, a small example with real output and a step-by-step flow, ending with key points — the model is "How JavaScript Works" on `what-javascript-is-and-how-it-runs`) (written as a concept, not a question), its short definition as the first bold paragraph (boxed automatically), the explanation and one example with its real output. Each concept is shown as its own card. No "how the code was run" introduction.
  2. **`## Interview Questions {#interview-questions}`:** the topic's interview questions, each a `#### Question?` heading with its short answer and a link to the concept above; each question is a collapsible card, closed initially.
  3. **`## References {#references}`.** No Practice section.
- **Concept explanations teach (owner's rule, 2026-11-24; replaces the earlier 15–25-line limit for concept notes):** the Software Engineering section is a separate learning track, not the government-exam notes, so the concept part of each topic is written like a teacher explains it:
  1. First name the concepts the topic covers (a short numbered list), then explain them one by one.
  2. For each concept: what it is (one-sentence definition), why it exists or what problem it solves, and how it works as numbered steps — explain every term before using it.
  3. One small example per idea with its real output, followed by a numbered step-by-step flow of what happens.
  4. A diagram whenever a picture explains it better (pipelines, stacks, flows, memory).
  5. A "How everything works together" example when the parts combine, and an "Important points to remember" list at the end.
  6. Plain, simple sentences; cover only the topic's main concepts, without side topics.
  The model page is "How JavaScript Works" on `javascript/what-javascript-is-and-how-it-runs`.
- **Code is formatted like a code editor (owner's rule, 2026-11-24):** one statement per line; never several statements on one line; function bodies, callbacks and object literals with more than one property go on their own indented lines (`setTimeout(() => {` … `}, 0);`, not `setTimeout(() => console.log(…), 0);`); blank lines separate the steps of an example.
- **Interview answers stay short (owner's rule, 2026-11-23): in the `## Interview Questions` section, each answer is the main point only:**
  1. **Short answer:** one or two sentences to say first in the interview, shown in the answer box (the first bold paragraph after the `###` question).
  2. **Key points:** three to five numbered points that explain how it works and why.
  3. **One example:** a small snippet with its **real output** (every snippet is run before publishing: JavaScript with Node.js, TypeScript with `tsc --strict`, React in a browser, Next.js in a test project). State the version when behaviour is version-specific.
  4. **Interview tip or pitfall** in one line, when useful.
  A "difference between" question gets one comparison table of three to five rows.
- **No third-party packages in examples (owner's rule, 2026-11-24):** code examples use only React, Next.js and plain JavaScript/TypeScript. Questions about libraries that are in the owner's list (Redux Toolkit, RTK Query, Zustand, React Hook Form, Zod, Axios) are answered conceptually, without library code.
- **Question kinds.** Concept questions, comparison questions (with a comparison table), output-based questions (the snippet, the output, and why), coding challenges (a working solution, its complexity and its tests) and scenario questions (the approach as steps, the trade-offs, and code).
- Each page ends with `## Practice {#practice}` (at most three short tasks) and `## References {#references}` (official documentation first: MDN Web Docs, the ECMAScript specification, the TypeScript Handbook, react.dev and nextjs.org).

## Topic Status

| Status         | Meaning                                  |
| -------------- | ---------------------------------------- |
| `Not started`  | No notes written yet.                    |
| `In progress`  | Research or writing has started.         |
| `Done`         | The notes are published.                 |

## Shared Subjects

Some subjects are needed in several places. Write the full explanation once, in the **main home**, and link to it from the other places.

| Subject                          | Main home                                  | Other places (link to the main home)                    |
| -------------------------------- | ------------------------------------------ | ------------------------------------------------------- |
| HTTP methods and status codes    | 1.2 HTTP and HTTPS                         | 16.1 REST API Design (API-design angle only)            |
| Cookies and sessions             | 1.2 HTTP and HTTPS                         | 20.2 Authentication Security (security attributes)      |
| CORS and same-origin policy      | 20.4 Browser and Transport Security        | 4.6 Browser and Web APIs; 16.3 API Integration          |
| Command line basics              | 1.3 Command Line Basics                    | 22.1 Linux for Developers (server administration angle) |
| DNS and domains                  | 1.1 How the Web Works                      | 22.3 Web Servers, Reverse Proxies and Domains           |
| API versioning and documentation | 16.1 REST API Design                       | 8.1 Backend Architecture                                |
| Backups and restore              | 14.4 Database Technologies and ORMs        | 23.4 Deployment                                         |
| N+1 query problem                | 14.3 Indexes, Transactions and Performance | 10.2 Django Models and ORM; 21.2 Backend Performance    |
| Testing tools per language       | 19.2 Frontend Testing; 19.3 Backend Testing | Each language and framework topic (link only)          |
| Caching                          | 14.5 NoSQL and Caching                     | 18.1 System Design Fundamentals; 21.2 Backend Performance |

## Suggested Learning Order

1. Web fundamentals → HTML → CSS → JavaScript → TypeScript
2. React → frontend architecture → Next.js
3. Backend fundamentals → one language and framework in depth (Python with Django or FastAPI, Node.js with NestJS, or Go)
4. SQL → PostgreSQL → data modeling → caching
5. Git and developer tools
6. API design → authentication → frontend and backend integration
7. Software design → system design → testing → security
8. Linux and networking → Docker → CI/CD → cloud deployment
9. AI-assisted and agentic development → building AI features

Choose one primary frontend stack and one primary backend stack and learn them deeply; study the other languages and frameworks for comparison and when a project needs them.

---

## 1. Web Fundamentals — `web-fundamentals`

### 1.1 How the Web Works

**Slug:** `how-the-web-works` · **Status:** Not started

- Client-Server Architecture
- IP Addresses, Ports, Domains and DNS
- What Happens When You Type a URL
- What a Web Server Does
- Static vs Dynamic Websites
- Frontend vs Backend

### 1.2 HTTP and HTTPS

**Slug:** `http-and-https` · **Status:** Not started

- HTTP and HTTPS
- Request and Response Lifecycle
- HTTP Methods
- HTTP Status Codes
- Headers, Query Parameters, Path Parameters and Request Bodies
- Cookies and Sessions
- HTTP Caching Headers
- HTTP/1.1, HTTP/2 and HTTP/3

### 1.3 Command Line Basics

**Slug:** `command-line-basics` · **Status:** Not started

- Terminal and Shell
- Navigating the File System
- Working with Files and Directories
- Pipes and Redirection
- Environment Variables and PATH
- Running Programs and Scripts

## 2. HTML — `html`

### 2.1 HTML Documents and Elements

**Slug:** `html-documents-and-elements` · **Status:** Not started

- HTML Document Structure
- Elements, Tags and Attributes
- Headings, Paragraphs, Links and Images
- Lists: Ordered, Unordered and Description Lists
- Tables
- div and span
- Audio, Video and iframe
- HTML Entities

### 2.2 HTML Forms

**Slug:** `html-forms` · **Status:** Not started

- Forms and Form Controls
- Labels and Grouping
- Input Types
- Validation Attributes
- Form Submission: GET vs POST

### 2.3 Semantic and Accessible HTML

**Slug:** `semantic-and-accessible-html` · **Status:** Not started

- Semantic HTML
- Accessibility Fundamentals and ARIA
- Meta Tags and Page Metadata
- Favicon and Document Title
- SEO-Friendly HTML Structure

## 3. CSS — `css`

### 3.1 CSS Basics and the Cascade

**Slug:** `css-basics-and-the-cascade` · **Status:** Not started

- Ways to Add CSS: Inline, Internal and External
- Selectors and Combinators
- Specificity and the Cascade
- Inheritance
- Colors, Backgrounds and Gradients
- Units: px, %, em, rem, vw and vh
- Typography and Web Fonts
- Pseudo-Classes and Pseudo-Elements
- CSS Variables (Custom Properties)

### 3.2 Box Model and Positioning

**Slug:** `box-model-and-positioning` · **Status:** Not started

- Box Model
- Width, Height, Margin, Padding and Border
- Display Property and Normal Flow
- Positioning: Static, Relative, Absolute, Fixed and Sticky
- Overflow, Stacking Context and z-index
- Borders, Shadows and Outlines

### 3.3 Flexbox and Grid

**Slug:** `flexbox-and-grid` · **Status:** Not started

- Flexbox
- CSS Grid
- Flexbox vs Grid
- Common Layout Patterns
- CSS Functions: calc(), min(), max() and clamp()

### 3.4 Responsive Design

**Slug:** `responsive-design` · **Status:** Not started

- Responsive Design Principles
- Media Queries
- Mobile-First Design
- Responsive Images
- Container Queries

### 3.5 Transitions and Animations

**Slug:** `transitions-and-animations` · **Status:** Not started

- Transitions
- Transforms
- Keyframe Animations
- Reduced Motion and Animation Performance

### 3.6 CSS Architecture and Tailwind CSS

**Slug:** `css-architecture-and-tailwind` · **Status:** Not started

- CSS Architecture and Reusable Styles
- BEM Naming Convention
- CSS Modules
- Sass and SCSS Fundamentals
- Utility-First CSS and Tailwind CSS
- Cross-Browser Compatibility

## 4. JavaScript — `javascript`

### 4.1 What JavaScript Is and How It Runs

**Slug:** `what-javascript-is-and-how-it-runs` · **Status:** Done

### 4.2 Data Types

**Slug:** `data-types` · **Status:** Done

### 4.3 Variables, undefined and null

**Slug:** `variables-undefined-and-null` · **Status:** Done

### 4.4 Strict Mode

**Slug:** `strict-mode` · **Status:** Done

### 4.5 Statements, Loops and Automatic Semicolon Insertion

**Slug:** `statements-loops-and-automatic-semicolon-insertion` · **Status:** Done

### 4.6 Equality and Type Coercion

**Slug:** `equality-and-type-coercion` · **Status:** Done

### 4.7 NaN, Infinity and Numbers

**Slug:** `nan-infinity-and-numbers` · **Status:** Done

### 4.8 Operators

**Slug:** `operators` · **Status:** Done

### 4.9 Object Immutability with freeze, seal and preventExtensions

**Slug:** `object-immutability-with-freeze-seal-and-preventextensions` · **Status:** Done

### 4.10 Scope and the Scope Chain

**Slug:** `scope-and-the-scope-chain` · **Status:** Done

### 4.11 Hoisting and the Temporal Dead Zone

**Slug:** `hoisting-and-the-temporal-dead-zone` · **Status:** Done

### 4.12 Closures and IIFE

**Slug:** `closures-and-iife` · **Status:** Done

### 4.13 Declaring and Calling Functions

**Slug:** `declaring-and-calling-functions` · **Status:** Done

### 4.14 Callbacks and Higher-Order Functions

**Slug:** `callbacks-and-higher-order-functions` · **Status:** Done

### 4.15 Pure Functions and Functional Techniques

**Slug:** `pure-functions-and-functional-techniques` · **Status:** Done

### 4.16 Parameters, Rest and Spread

**Slug:** `parameters-rest-and-spread` · **Status:** Done

### 4.17 How the Value of this Is Decided

**Slug:** `how-the-value-of-this-is-decided` · **Status:** Done

### 4.18 call, apply and bind

**Slug:** `call-apply-and-bind` · **Status:** Done

### 4.19 Explicit Binding and Lost this

**Slug:** `explicit-binding-and-lost-this` · **Status:** Done

### 4.20 this Output Questions

**Slug:** `this-output-questions` · **Status:** Done

### 4.21 Creating Objects and Working with Properties

**Slug:** `creating-objects-and-working-with-properties` · **Status:** Done

### 4.22 JSON

**Slug:** `json` · **Status:** Done

### 4.23 References, Copying and Comparison

**Slug:** `references-copying-and-comparison` · **Status:** Done

### 4.24 Destructuring, Optional Chaining and Nullish Coalescing

**Slug:** `destructuring-optional-chaining-and-nullish-coalescing` · **Status:** Done

### 4.25 Prototypes and Inheritance

**Slug:** `prototypes-and-inheritance` · **Status:** Done

### 4.26 Classes

**Slug:** `classes` · **Status:** Done

### 4.27 Object-Oriented Programming and Patterns

**Slug:** `object-oriented-programming-and-patterns` · **Status:** Done

### 4.28 Array Methods

**Slug:** `array-methods` · **Status:** Done

### 4.29 String Basics and Immutability

**Slug:** `string-basics-and-immutability` · **Status:** Done

### 4.30 Searching, Extracting and Changing Strings

**Slug:** `searching-extracting-and-changing-strings` · **Status:** Done

### 4.31 Regular Expressions and URL Encoding

**Slug:** `regular-expressions-and-url-encoding` · **Status:** Done

### 4.32 Synchronous vs Asynchronous and the Single Thread

**Slug:** `synchronous-vs-asynchronous-and-the-single-thread` · **Status:** Done

### 4.33 Runtime, Engine and Web APIs

**Slug:** `runtime-engine-and-web-apis` · **Status:** Done

### 4.34 Event Loop, Call Stack and Queues

**Slug:** `event-loop-call-stack-and-queues` · **Status:** Done

### 4.35 Callbacks and Promises

**Slug:** `callbacks-and-promises` · **Status:** Done

### 4.36 async and await

**Slug:** `async-and-await` · **Status:** Done

### 4.37 Timers

**Slug:** `timers` · **Status:** Done

### 4.38 DOM and BOM

**Slug:** `dom-and-bom` · **Status:** Done

### 4.39 Events and Propagation

**Slug:** `events-and-propagation` · **Status:** Done

### 4.40 Loading Scripts

**Slug:** `loading-scripts` · **Status:** Done

### 4.41 window, location, history and navigator

**Slug:** `window-location-history-and-navigator` · **Status:** Done

### 4.42 Forms

**Slug:** `forms` · **Status:** Done

### 4.43 Cookies and Web Storage

**Slug:** `cookies-and-web-storage` · **Status:** Done

### 4.44 HTTP from JavaScript

**Slug:** `http-from-javascript` · **Status:** Done

### 4.45 Workers and Progressive Web Apps

**Slug:** `workers-and-progressive-web-apps` · **Status:** Done

### 4.46 ES6 and Later Editions

**Slug:** `es6-and-later-editions` · **Status:** Done

### 4.47 Modules

**Slug:** `modules` · **Status:** Done

### 4.48 Symbols, Iterators and Generators

**Slug:** `symbols-iterators-and-generators` · **Status:** Done

### 4.49 Set, Map, WeakSet and WeakMap

**Slug:** `set-map-weakset-and-weakmap` · **Status:** Done

### 4.50 Newer Language Features

**Slug:** `newer-language-features` · **Status:** Done

### 4.51 Tooling, Runtimes and Other Questions

**Slug:** `tooling-runtimes-and-other-questions` · **Status:** Done

### 4.52 Handling Errors

**Slug:** `handling-errors` · **Status:** Done

### 4.53 Debugging and the Console

**Slug:** `debugging-and-the-console` · **Status:** Done

### 4.54 Security

**Slug:** `security` · **Status:** Done

### 4.55 Memory and Garbage Collection

**Slug:** `memory-and-garbage-collection` · **Status:** Done

### 4.56 Debouncing, Throttling and Optimization Techniques

**Slug:** `debouncing-throttling-and-optimization-techniques` · **Status:** Done

### 4.57 Bundle Size and Loading

**Slug:** `bundle-size-and-loading` · **Status:** Done

### 4.58 String Problems

**Slug:** `string-problems` · **Status:** Done

### 4.59 Array Problems

**Slug:** `array-problems` · **Status:** Done

### 4.60 Implement a Utility

**Slug:** `implement-a-utility` · **Status:** Done

### 4.61 Data Loading and User Input

**Slug:** `data-loading-and-user-input` · **Status:** Done

### 4.62 Reliability and Coordination of Async Work

**Slug:** `reliability-and-coordination-of-async-work` · **Status:** Done

## 5. TypeScript — `typescript`

### 5.1 What TypeScript Is and Why It Is Used

**Slug:** `what-typescript-is-and-why-it-is-used` · **Status:** Done

### 5.2 Compilation and the Type System

**Slug:** `compilation-and-the-type-system` · **Status:** Done

### 5.3 Primitive and Built-in Types

**Slug:** `primitive-and-built-in-types` · **Status:** Done

### 5.4 any, unknown, never and void

**Slug:** `any-unknown-never-and-void` · **Status:** Done

### 5.5 null and undefined

**Slug:** `null-and-undefined` · **Status:** Done

### 5.6 Arrays, Tuples and Enums

**Slug:** `arrays-tuples-and-enums` · **Status:** Done

### 5.7 Interfaces and Type Aliases

**Slug:** `interfaces-and-type-aliases` · **Status:** Done

### 5.8 Extending and Merging

**Slug:** `extending-and-merging` · **Status:** Done

### 5.9 Property Modifiers

**Slug:** `property-modifiers` · **Status:** Done

### 5.10 Unions, Intersections and Literals

**Slug:** `unions-intersections-and-literals` · **Status:** Done

### 5.11 Narrowing and Widening

**Slug:** `narrowing-and-widening` · **Status:** Done

### 5.12 Typing Function Signatures

**Slug:** `typing-function-signatures` · **Status:** Done

### 5.13 Parameters

**Slug:** `parameters` · **Status:** Done

### 5.14 Callbacks and Overloads

**Slug:** `callbacks-and-overloads` · **Status:** Done

### 5.15 Generic Basics

**Slug:** `generic-basics` · **Status:** Done

### 5.16 Constraints, Defaults and Reuse

**Slug:** `constraints-defaults-and-reuse` · **Status:** Done

### 5.17 Object-Shaping Utilities

**Slug:** `object-shaping-utilities` · **Status:** Done

### 5.18 Union and Function Utilities

**Slug:** `union-and-function-utilities` · **Status:** Done

### 5.19 Type Operators

**Slug:** `type-operators` · **Status:** Done

### 5.20 Type-Level Programming

**Slug:** `type-level-programming` · **Status:** Done

### 5.21 Declarations, Namespaces and Augmentation

**Slug:** `declarations-namespaces-and-augmentation` · **Status:** Done

### 5.22 Const Assertions and satisfies

**Slug:** `const-assertions-and-satisfies` · **Status:** Done

### 5.23 Type Assertions

**Slug:** `type-assertions` · **Status:** Done

### 5.24 User-Defined Type Guards and Safe Narrowing

**Slug:** `user-defined-type-guards-and-safe-narrowing` · **Status:** Done

### 5.25 Exhaustiveness Checking

**Slug:** `exhaustiveness-checking` · **Status:** Done

### 5.26 Classes and Members

**Slug:** `classes-and-members` · **Status:** Done

### 5.27 Access Control and readonly

**Slug:** `access-control-and-readonly` · **Status:** Done

### 5.28 Inheritance and Abstraction

**Slug:** `inheritance-and-abstraction` · **Status:** Done

### 5.29 Classes vs Interfaces

**Slug:** `classes-vs-interfaces` · **Status:** Done

### 5.30 OOP Principles, Decorators and Mixins

**Slug:** `oop-principles-decorators-and-mixins` · **Status:** Done

### 5.31 Modules

**Slug:** `modules` · **Status:** Done

### 5.32 tsconfig and Compiler Options

**Slug:** `tsconfig-and-compiler-options` · **Status:** Done

### 5.33 Compiling and Debugging

**Slug:** `compiling-and-debugging` · **Status:** Done

### 5.34 Declaration Files and Third-Party Types

**Slug:** `declaration-files-and-third-party-types` · **Status:** Done

### 5.35 Typing a Next.js App

**Slug:** `typing-a-next-js-app` · **Status:** Done

### 5.36 Typing Data from APIs

**Slug:** `typing-data-from-apis` · **Status:** Done

### 5.37 Typing Data Shapes

**Slug:** `typing-data-shapes` · **Status:** Done

### 5.38 Typing Functions

**Slug:** `typing-functions` · **Status:** Done

### 5.39 Type-Safe Logic and Type-Level Tasks

**Slug:** `type-safe-logic-and-type-level-tasks` · **Status:** Done

### 5.40 any, unknown and Intersections

**Slug:** `any-unknown-and-intersections` · **Status:** Done

### 5.41 Merging, Inference and Widening

**Slug:** `merging-inference-and-widening` · **Status:** Done

## 6. React — `react`

### 6.1 What React Is and Why It Is Used

**Slug:** `what-react-is-and-why-it-is-used` · **Status:** Done

### 6.2 JSX

**Slug:** `jsx` · **Status:** Done

### 6.3 Elements, Components and the React Packages

**Slug:** `elements-components-and-the-react-packages` · **Status:** Done

### 6.4 Prop Type Checking

**Slug:** `prop-type-checking` · **Status:** Done

### 6.5 Props and Data Flow

**Slug:** `props-and-data-flow` · **Status:** Done

### 6.6 State Basics

**Slug:** `state-basics` · **Status:** Done

### 6.7 Events

**Slug:** `events` · **Status:** Done

### 6.8 Conditional Rendering, Lists and Keys

**Slug:** `conditional-rendering-lists-and-keys` · **Status:** Done

### 6.9 Fragments and Portals

**Slug:** `fragments-and-portals` · **Status:** Done

### 6.10 Controlled and Uncontrolled Components

**Slug:** `controlled-and-uncontrolled-components` · **Status:** Done

### 6.11 Virtual DOM

**Slug:** `virtual-dom` · **Status:** Done

### 6.12 Reconciliation and the Diffing Algorithm

**Slug:** `reconciliation-and-the-diffing-algorithm` · **Status:** Done

### 6.13 React Fiber

**Slug:** `react-fiber` · **Status:** Done

### 6.14 What Triggers a Re-render

**Slug:** `what-triggers-a-re-render` · **Status:** Done

### 6.15 Batching

**Slug:** `batching` · **Status:** Done

### 6.16 Pure Components and React memo

**Slug:** `pure-components-and-react-memo` · **Status:** Done

### 6.17 Finding and Preventing Unnecessary Re-renders

**Slug:** `finding-and-preventing-unnecessary-re-renders` · **Status:** Done

### 6.18 Hooks Basics and Rules

**Slug:** `hooks-basics-and-rules` · **Status:** Done

### 6.19 useState

**Slug:** `usestate` · **Status:** Done

### 6.20 useEffect

**Slug:** `useeffect` · **Status:** Done

### 6.21 useRef, forwardRef and useImperativeHandle

**Slug:** `useref-forwardref-and-useimperativehandle` · **Status:** Done

### 6.22 useContext

**Slug:** `usecontext` · **Status:** Done

### 6.23 useMemo, useCallback and React memo

**Slug:** `usememo-usecallback-and-react-memo` · **Status:** Done

### 6.24 useReducer

**Slug:** `usereducer` · **Status:** Done

### 6.25 useTransition, useDeferredValue, useId and Other Hooks

**Slug:** `usetransition-usedeferredvalue-useid-and-other-hooks` · **Status:** Done

### 6.26 Custom Hooks

**Slug:** `custom-hooks` · **Status:** Done

### 6.27 Kinds of State and Choosing a Tool

**Slug:** `kinds-of-state-and-choosing-a-tool` · **Status:** Done

### 6.28 Prop Drilling and the Context API

**Slug:** `prop-drilling-and-the-context-api` · **Status:** Done

### 6.29 Flux, MobX, Zustand and Other Alternatives

**Slug:** `flux-mobx-zustand-and-other-alternatives` · **Status:** Done

### 6.30 Redux Core

**Slug:** `redux-core` · **Status:** Done

### 6.31 Redux Toolkit, Selectors and DevTools

**Slug:** `redux-toolkit-selectors-and-devtools` · **Status:** Done

### 6.32 Redux Middleware and Async Logic

**Slug:** `redux-middleware-and-async-logic` · **Status:** Done

### 6.33 RTK Query

**Slug:** `rtk-query` · **Status:** Done

### 6.34 General Optimization Techniques

**Slug:** `general-optimization-techniques` · **Status:** Done

### 6.35 Code Splitting, Lazy Loading and Bundle Size

**Slug:** `code-splitting-lazy-loading-and-bundle-size` · **Status:** Done

### 6.36 Large Lists and Tables

**Slug:** `large-lists-and-tables` · **Status:** Done

### 6.37 Memory, Images, Forms and Requests

**Slug:** `memory-images-forms-and-requests` · **Status:** Done

### 6.38 Components and Composition

**Slug:** `components-and-composition` · **Status:** Done

### 6.39 Higher-Order Components

**Slug:** `higher-order-components` · **Status:** Done

### 6.40 Render Props

**Slug:** `render-props` · **Status:** Done

### 6.41 Other Design Patterns

**Slug:** `other-design-patterns` · **Status:** Done

### 6.42 Structuring Large Applications and Component Libraries

**Slug:** `structuring-large-applications-and-component-libraries` · **Status:** Done

### 6.43 Form Basics

**Slug:** `form-basics` · **Status:** Done

### 6.44 Form Libraries

**Slug:** `form-libraries` · **Status:** Done

### 6.45 Complex Forms

**Slug:** `complex-forms` · **Status:** Done

### 6.46 Fetching Data and Request States

**Slug:** `fetching-data-and-request-states` · **Status:** Done

### 6.47 Cancellation and Race Conditions

**Slug:** `cancellation-and-race-conditions` · **Status:** Done

### 6.48 Pagination and Infinite Scrolling

**Slug:** `pagination-and-infinite-scrolling` · **Status:** Done

### 6.49 Retries, Authentication and Synchronization

**Slug:** `retries-authentication-and-synchronization` · **Status:** Done

### 6.50 Lifecycle Phases and Methods

**Slug:** `lifecycle-phases-and-methods` · **Status:** Done

### 6.51 setState in Class Components

**Slug:** `setstate-in-class-components` · **Status:** Done

### 6.52 Error Boundaries

**Slug:** `error-boundaries` · **Status:** Done

### 6.53 Error Handling in Function Components

**Slug:** `error-handling-in-function-components` · **Status:** Done

### 6.54 Strict Mode

**Slug:** `strict-mode` · **Status:** Done

### 6.55 Client-Side Routing

**Slug:** `client-side-routing` · **Status:** Done

### 6.56 Protected Routes and Redirects

**Slug:** `protected-routes-and-redirects` · **Status:** Done

### 6.57 XSS and Rendering Untrusted Content

**Slug:** `xss-and-rendering-untrusted-content` · **Status:** Done

### 6.58 Authentication, Authorization and Data Protection

**Slug:** `authentication-authorization-and-data-protection` · **Status:** Done

### 6.59 Test Types and Tools

**Slug:** `test-types-and-tools` · **Status:** Done

### 6.60 React Testing Library

**Slug:** `react-testing-library` · **Status:** Done

### 6.61 Testing Async Code, Hooks, Context and Redux

**Slug:** `testing-async-code-hooks-context-and-redux` · **Status:** Done

### 6.62 Snapshot and Shallow Rendering

**Slug:** `snapshot-and-shallow-rendering` · **Status:** Done

### 6.63 Concurrent Rendering

**Slug:** `concurrent-rendering` · **Status:** Done

### 6.64 Server-Side Rendering and Hydration

**Slug:** `server-side-rendering-and-hydration` · **Status:** Done

### 6.65 Server Components

**Slug:** `server-components` · **Status:** Done

### 6.66 React 19 Features

**Slug:** `react-19-features` · **Status:** Done

### 6.67 Styling

**Slug:** `styling` · **Status:** Done

### 6.68 React DevTools

**Slug:** `react-devtools` · **Status:** Done

### 6.69 Internationalization

**Slug:** `internationalization` · **Status:** Done

### 6.70 Output Questions

**Slug:** `output-questions` · **Status:** Done

### 6.71 Coding Challenges

**Slug:** `coding-challenges` · **Status:** Done

### 6.72 Real-World Scenarios

**Slug:** `real-world-scenarios` · **Status:** Done

## 7. Next.js — `nextjs`

### 7.1 What Next.js Is and Why Use It

**Slug:** `what-next-js-is-and-why-use-it` · **Status:** Done

### 7.2 App Router and Pages Router

**Slug:** `app-router-and-pages-router` · **Status:** Done

### 7.3 File-Based Routing and Project Structure

**Slug:** `file-based-routing-and-project-structure` · **Status:** Done

### 7.4 Special Files

**Slug:** `special-files` · **Status:** Done

### 7.5 Dynamic Routes and Route Segments

**Slug:** `dynamic-routes-and-route-segments` · **Status:** Done

### 7.6 Route Groups, Parallel and Intercepting Routes

**Slug:** `route-groups-parallel-and-intercepting-routes` · **Status:** Done

### 7.7 Server Components and Client Components

**Slug:** `server-components-and-client-components` · **Status:** Done

### 7.8 The use client Directive

**Slug:** `the-use-client-directive` · **Status:** Done

### 7.9 Composition and Serialization Rules

**Slug:** `composition-and-serialization-rules` · **Status:** Done

### 7.10 Component Boundary Scenarios

**Slug:** `component-boundary-scenarios` · **Status:** Done

### 7.11 SSR, SSG, ISR and CSR

**Slug:** `ssr-ssg-isr-and-csr` · **Status:** Done

### 7.12 Static and Dynamic Rendering

**Slug:** `static-and-dynamic-rendering` · **Status:** Done

### 7.13 Hydration

**Slug:** `hydration` · **Status:** Done

### 7.14 Streaming and Suspense

**Slug:** `streaming-and-suspense` · **Status:** Done

### 7.15 Rendering Scenarios

**Slug:** `rendering-scenarios` · **Status:** Done

### 7.16 Fetching Data on the Server and the Client

**Slug:** `fetching-data-on-the-server-and-the-client` · **Status:** Done

### 7.17 Parallel and Sequential Fetching

**Slug:** `parallel-and-sequential-fetching` · **Status:** Done

### 7.18 Caching Layers

**Slug:** `caching-layers` · **Status:** Done

### 7.19 Revalidation

**Slug:** `revalidation` · **Status:** Done

### 7.20 Freshness and Failure Scenarios

**Slug:** `freshness-and-failure-scenarios` · **Status:** Done

### 7.21 Route Handlers

**Slug:** `route-handlers` · **Status:** Done

### 7.22 Validation, Errors and Cookies

**Slug:** `validation-errors-and-cookies` · **Status:** Done

### 7.23 Server Actions

**Slug:** `server-actions` · **Status:** Done

### 7.24 Authentication Basics and Tokens

**Slug:** `authentication-basics-and-tokens` · **Status:** Done

### 7.25 Protecting Routes and Data

**Slug:** `protecting-routes-and-data` · **Status:** Done

### 7.26 Sessions, Refresh and Logout

**Slug:** `sessions-refresh-and-logout` · **Status:** Done

### 7.27 Authentication Architecture Scenarios

**Slug:** `authentication-architecture-scenarios` · **Status:** Done

### 7.28 Common Web Attacks

**Slug:** `common-web-attacks` · **Status:** Done

### 7.29 Secrets and Environment Variables

**Slug:** `secrets-and-environment-variables` · **Status:** Done

### 7.30 Server-Side Authorization

**Slug:** `server-side-authorization` · **Status:** Done

### 7.31 Middleware and Proxy

**Slug:** `middleware-and-proxy` · **Status:** Done

### 7.32 Navigation

**Slug:** `navigation` · **Status:** Done

### 7.33 Route and Query Parameters

**Slug:** `route-and-query-parameters` · **Status:** Done

### 7.34 Advanced Routing Patterns

**Slug:** `advanced-routing-patterns` · **Status:** Done

### 7.35 Optimization Overview

**Slug:** `optimization-overview` · **Status:** Done

### 7.36 Code Splitting and Lazy Loading

**Slug:** `code-splitting-and-lazy-loading` · **Status:** Done

### 7.37 Images, Fonts and Scripts

**Slug:** `images-fonts-and-scripts` · **Status:** Done

### 7.38 Bundle Size and Large Data

**Slug:** `bundle-size-and-large-data` · **Status:** Done

### 7.39 Configuration and Tooling

**Slug:** `configuration-and-tooling` · **Status:** Done

### 7.40 Styling

**Slug:** `styling` · **Status:** Done

### 7.41 Metadata and SEO

**Slug:** `metadata-and-seo` · **Status:** Done

### 7.42 Internationalization

**Slug:** `internationalization` · **Status:** Done

### 7.43 Static Export and Legacy Features

**Slug:** `static-export-and-legacy-features` · **Status:** Done

### 7.44 Deployment

**Slug:** `deployment` · **Status:** Done

### 7.45 Custom App, Document and Error Pages

**Slug:** `custom-app-document-and-error-pages` · **Status:** Done

### 7.46 Data Fetching Functions

**Slug:** `data-fetching-functions` · **Status:** Done

### 7.47 Pages Router Features

**Slug:** `pages-router-features` · **Status:** Done

### 7.48 TypeScript Setup

**Slug:** `typescript-setup` · **Status:** Done

### 7.49 Typing Next.js Code

**Slug:** `typing-next-js-code` · **Status:** Done

### 7.50 State Management

**Slug:** `state-management` · **Status:** Done

### 7.51 Architecture and Maintainability

**Slug:** `architecture-and-maintainability` · **Status:** Done

### 7.52 Testing

**Slug:** `testing` · **Status:** Done

## 8. Backend Fundamentals — `backend-fundamentals`

### 8.1 Backend Architecture and Request Lifecycle

**Slug:** `backend-architecture` · **Status:** Not started

- Backend Responsibilities
- Runtimes and Frameworks
- Request Lifecycle
- Routing, Controllers and Handlers
- Middleware
- Business Logic and Service Layers
- Data Access Layer and Repositories

### 8.2 Configuration, Validation, Logging and Errors

**Slug:** `configuration-validation-logging-errors` · **Status:** Not started

- Configuration Management
- Environment Variables and Secrets
- Input Validation
- Error Handling
- Logging

### 8.3 Common Backend Features

**Slug:** `common-backend-features` · **Status:** Not started

- Pagination, Sorting, Filtering and Searching
- File Uploads and Object Storage
- Sending Email
- Background Jobs and Task Queues
- Scheduled Jobs

### 8.4 Choosing a Backend Language and Framework

**Slug:** `choosing-a-backend-stack` · **Status:** Not started

- Python, JavaScript (Node.js) and Go Compared
- Django, FastAPI and NestJS Compared
- Choosing a Stack Based on Project Requirements

## 9. Python — `python`

### 9.1 Python Foundations

**Slug:** `python-foundations` · **Status:** Not started

- Python Syntax and Indentation
- Variables and Built-in Data Types
- Conditions and Loops
- Functions and Arguments
- Lists, Tuples, Sets and Dictionaries
- Comprehensions
- Strings and String Formatting
- Exceptions
- File Handling

### 9.2 Python in Depth

**Slug:** `python-in-depth` · **Status:** Not started

- Object-Oriented Programming in Python
- Iterators and Generators
- Decorators
- Context Managers
- Type Hints
- Asynchronous Python with asyncio
- Mutable Default Arguments and Other Common Pitfalls

### 9.3 Python Projects and Tooling

**Slug:** `python-projects-and-tooling` · **Status:** Not started

- Modules and Packages
- Virtual Environments
- Package Management: pip, pyproject.toml and uv
- Python Project Structure
- Linting and Formatting

## 10. Django and Django REST Framework — `django`

### 10.1 Django Fundamentals

**Slug:** `django-fundamentals` · **Status:** Not started

- Django Project vs App
- manage.py and Settings
- URL Routing
- Views and Request and Response Objects
- Templates and Template Inheritance
- Static and Media Files
- Class-Based Views

### 10.2 Django Models and ORM

**Slug:** `django-models-and-orm` · **Status:** Not started

- Models and Fields
- Relationships
- Migrations
- QuerySets and Lookups
- select_related and prefetch_related
- Aggregation and Annotation
- Django Admin

### 10.3 Forms, Authentication and Middleware

**Slug:** `django-forms-auth-middleware` · **Status:** Not started

- Forms and ModelForms
- Validation
- Authentication and Authorization
- Groups and Permissions
- Sessions and Messages
- Middleware
- Signals

### 10.4 Django REST Framework

**Slug:** `django-rest-framework` · **Status:** Not started

- Serializers and ModelSerializers
- API Views and Generic Views
- ViewSets and Routers
- Authentication: Session, Token and JWT
- Permissions
- Throttling
- Filtering, Searching, Ordering and Pagination
- Nested Serializers and Relationships
- Exception Handling
- OpenAPI Documentation

### 10.5 Django in Production

**Slug:** `django-in-production` · **Status:** Not started

- Settings for Development and Production
- Caching
- File Uploads and Storage
- Background Tasks with Celery
- WSGI and ASGI
- Deployment Checklist

## 11. FastAPI — `fastapi`

### 11.1 FastAPI Fundamentals

**Slug:** `fastapi-fundamentals` · **Status:** Not started

- Path Operations and Routing
- Path and Query Parameters
- Request Bodies with Pydantic Models
- Response Models and Status Codes
- Validation and Error Handling
- Dependency Injection
- Async Endpoints
- Automatic API Documentation

### 11.2 FastAPI Applications

**Slug:** `fastapi-applications` · **Status:** Not started

- Project Structure and APIRouter
- Databases with SQLAlchemy
- Migrations with Alembic
- Authentication with OAuth2 and JWT
- Middleware and CORS
- Background Tasks
- Settings Management
- Running with Uvicorn in Production

## 12. Node.js and NestJS — `nodejs`

### 12.1 Node.js Fundamentals

**Slug:** `nodejs-fundamentals` · **Status:** Not started

- Node.js Runtime and the Event Loop
- CommonJS and ES Modules
- The File System Module
- Streams and Buffers
- The HTTP Module
- Express.js Basics
- Error Handling in Node.js

### 12.2 NestJS Fundamentals

**Slug:** `nestjs-fundamentals` · **Status:** Not started

- NestJS Architecture
- Modules
- Controllers
- Providers and Dependency Injection
- Pipes and Validation with DTOs
- Guards
- Interceptors
- Exception Filters

### 12.3 NestJS Applications

**Slug:** `nestjs-applications` · **Status:** Not started

- Configuration Module
- Databases with Prisma or TypeORM
- Authentication with JWT and Passport
- Role-Based Authorization
- OpenAPI Documentation with Swagger
- Testing NestJS Applications

## 13. Go — `golang`

### 13.1 Go Foundations

**Slug:** `go-foundations` · **Status:** Not started

- Go Syntax, Packages and Modules
- Variables, Types and Constants
- Control Flow
- Functions and Multiple Return Values
- Arrays, Slices and Maps
- Structs and Methods
- Pointers
- Interfaces
- Error Handling

### 13.2 Concurrency in Go

**Slug:** `concurrency-in-go` · **Status:** Not started

- Goroutines
- Channels
- select
- sync Package: WaitGroup and Mutex
- context Package
- Common Concurrency Patterns

### 13.3 Web Services in Go

**Slug:** `web-services-in-go` · **Status:** Not started

- HTTP Servers with net/http
- Routing and Middleware
- JSON Encoding and Decoding
- Databases with database/sql
- Configuration and Graceful Shutdown
- Testing Go Code

## 14. Databases — `databases`

### 14.1 Relational Data Modeling

**Slug:** `relational-data-modeling` · **Status:** Not started

- Tables, Rows, Columns and Constraints
- Primary and Foreign Keys
- Relationships: One-to-One, One-to-Many and Many-to-Many
- ER Diagrams
- Normalization in Practice
- Designing a Schema for an Application

### 14.2 SQL Hands-On

**Slug:** `sql-hands-on` · **Status:** Not started

- SELECT, INSERT, UPDATE and DELETE
- WHERE, ORDER BY and LIMIT
- Aggregate Functions, GROUP BY and HAVING
- JOINs
- Subqueries and CTEs
- Window Functions
- Views
- Stored Procedures and Functions

### 14.3 Indexes, Transactions and Performance

**Slug:** `indexes-transactions-and-performance` · **Status:** Not started

- Indexes
- Query Plans with EXPLAIN
- Transactions and ACID
- Isolation Levels and Locking
- N+1 Query Problem
- Connection Pooling

### 14.4 Database Technologies and ORMs

**Slug:** `database-technologies-and-orms` · **Status:** Not started

- PostgreSQL, MySQL and SQLite
- Choosing a Database for an Application
- ORM Concepts
- SQLAlchemy, Prisma and Other ORMs
- Database Migrations
- Backups and Restore

### 14.5 NoSQL and Caching

**Slug:** `nosql-and-caching` · **Status:** Not started

- Relational vs NoSQL Databases
- Document Databases and MongoDB
- Redis Fundamentals
- Caching Patterns: Cache-Aside, Write-Through and Write-Behind
- Cache Invalidation and Expiry
- When Not to Cache

## 15. Developer Tools and Git — `developer-tools-and-git`

### 15.1 Browser Developer Tools

**Slug:** `browser-developer-tools` · **Status:** Not started

- Inspecting Elements and Styles
- Console
- Debugging JavaScript with Breakpoints
- Network Tab and Request Inspection
- Performance and Lighthouse

### 15.2 Package Managers

**Slug:** `package-managers` · **Status:** Not started

- npm, pnpm and yarn
- package.json and Scripts
- Dependencies and devDependencies
- Semantic Version Ranges
- Lock Files

### 15.3 Git Fundamentals

**Slug:** `git-fundamentals` · **Status:** Not started

- Repository, Working Tree, Staging Area and Commits
- init, clone, status, add, commit and log
- .gitignore
- Remotes: push, fetch and pull
- Undoing Changes: restore, revert and reset
- Writing Good Commit Messages

### 15.4 Branching, Merging and Rebasing

**Slug:** `branching-merging-and-rebasing` · **Status:** Not started

- Branches
- Merging and Merge Conflicts
- Rebasing
- stash and cherry-pick
- Git Workflows: Feature Branches and Trunk-Based Development

### 15.5 Collaboration on GitHub

**Slug:** `collaboration-on-github` · **Status:** Not started

- GitHub Repository Management
- Pull Requests
- Code Reviews on Pull Requests
- Issues and Project Boards
- README and Project Documentation

## 16. API Design and Integration — `api-design`

### 16.1 REST API Design

**Slug:** `rest-api-design` · **Status:** Not started

- What an API Is
- REST Constraints and Resource Design
- RESTful URL Conventions
- Methods and Status Codes in API Design
- Request and Response Formats
- Pagination Strategies
- Filtering, Sorting and Searching
- Validation Error Formats
- Idempotency
- API Versioning
- OpenAPI Specification and API Documentation

### 16.2 API Authentication and Authorization

**Slug:** `api-authentication-and-authorization` · **Status:** Not started

- Authentication vs Authorization
- Session-Based vs Token-Based Authentication
- JWT Structure and Lifecycle
- Access and Refresh Token Flow
- OAuth 2.0 and OpenID Connect
- API Keys
- Role-Based and Permission-Based Access Control

### 16.3 API Integration and Real-Time Communication

**Slug:** `api-integration-and-real-time` · **Status:** Not started

- Consuming Third-Party APIs
- Timeouts, Retries and Error Handling
- Rate Limiting
- Webhooks
- WebSockets and Server-Sent Events
- GraphQL Overview
- gRPC Overview
- Postman and API Clients

## 17. Software Design and Architecture — `software-design`

### 17.1 Programming Paradigms and OOP in Practice

**Slug:** `paradigms-and-oop` · **Status:** Not started

- Procedural, Object-Oriented and Functional Programming
- Encapsulation, Inheritance, Abstraction and Polymorphism
- Composition over Inheritance

### 17.2 Clean Code and Design Principles

**Slug:** `clean-code-and-principles` · **Status:** Not started

- SOLID Principles
- DRY, KISS and YAGNI
- Separation of Concerns
- Cohesion and Coupling
- Clean Code and Naming
- Code Smells and Refactoring

### 17.3 Design Patterns

**Slug:** `design-patterns` · **Status:** Not started

- Factory
- Singleton
- Strategy
- Adapter
- Observer
- Decorator
- Repository
- Dependency Injection

### 17.4 Application Architecture

**Slug:** `application-architecture` · **Status:** Not started

- Layered Architecture
- MVC and Related Patterns
- Modular Monolith
- Microservices
- Monolith vs Microservices
- Domain-Driven Design Overview
- Event-Driven Architecture
- Message Queues and Brokers

## 18. System Design — `system-design`

### 18.1 System Design Fundamentals

**Slug:** `system-design-fundamentals` · **Status:** Not started

- Scalability: Vertical and Horizontal Scaling
- Availability, Reliability and Fault Tolerance
- Latency and Throughput
- Load Balancing
- Caching and CDNs in System Design
- Database Replication
- Sharding and Partitioning
- CAP Theorem and Consistency Models
- Queues and Asynchronous Processing

### 18.2 System Design Interview Practice

**Slug:** `system-design-interviews` · **Status:** Not started

- How to Approach a System Design Interview
- Back-of-the-Envelope Estimation
- Design a URL Shortener
- Design a Rate Limiter
- Design a Chat System
- Design a News Feed
- Design a Notification System
- Design a File Storage Service

## 19. Testing and Debugging — `testing`

### 19.1 Testing Fundamentals

**Slug:** `testing-fundamentals` · **Status:** Not started

- Why Testing Matters
- Test Pyramid
- Unit, Integration and End-to-End Tests
- Regression and Smoke Testing
- Manual vs Automated Testing
- Test Cases and Test Plans
- Arrange-Act-Assert
- Mocks, Stubs and Fakes
- Code Coverage and Its Limits
- Test-Driven Development

### 19.2 Frontend Testing

**Slug:** `frontend-testing` · **Status:** Not started

- Unit Testing with Vitest or Jest
- Component Testing with Testing Library
- Browser Testing with Playwright
- Mocking API Calls

### 19.3 Backend Testing

**Slug:** `backend-testing` · **Status:** Not started

- Testing Python with pytest
- Testing Django and DRF APIs
- Testing FastAPI Applications
- Testing NestJS Applications with Jest
- Testing Go Code with the testing Package
- Test Databases and Fixtures
- Running Tests in CI

### 19.4 Debugging

**Slug:** `debugging` · **Status:** Not started

- A Systematic Debugging Process
- Using Debuggers
- Reading Stack Traces and Logs
- Debugging Unfamiliar Codebases
- Root-Cause Analysis

## 20. Application Security — `security`

### 20.1 Security Fundamentals for Developers

**Slug:** `security-fundamentals` · **Status:** Not started

- Threat Modeling
- OWASP Top 10
- Least Privilege and Access Control
- Secrets Management
- Dependency Vulnerability Scanning
- Logging Without Exposing Sensitive Data

### 20.2 Authentication Security

**Slug:** `authentication-security` · **Status:** Not started

- Password Hashing and Salting
- Session Security
- Secure Cookie Attributes
- Multi-Factor Authentication
- Account Recovery and Brute-Force Protection

### 20.3 Common Web Vulnerabilities

**Slug:** `web-vulnerabilities` · **Status:** Not started

- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- SQL Injection
- Command Injection
- Server-Side Request Forgery (SSRF)
- Broken Access Control and IDOR
- File Upload Security
- Input Validation and Output Encoding

### 20.4 Browser and Transport Security

**Slug:** `browser-and-transport-security` · **Status:** Not started

- HTTPS and TLS Basics
- Same-Origin Policy and CORS
- Content Security Policy
- Security Headers

## 21. Performance and Observability — `performance`

### 21.1 Frontend Performance

**Slug:** `frontend-performance` · **Status:** Not started

- Measuring Before Optimizing
- Core Web Vitals
- Critical Rendering Path
- Lazy Loading and Code Splitting
- Image and Font Optimization
- Bundle Analysis
- Compression and Browser Caching

### 21.2 Backend Performance and Reliability

**Slug:** `backend-performance-and-reliability` · **Status:** Not started

- Database Query Profiling
- Caching at Application and Database Layers
- Background Processing
- Timeouts, Retries and Circuit Breakers
- Health Checks
- Graceful Shutdown
- Load and Stress Testing
- CPU and Memory Profiling

### 21.3 Observability

**Slug:** `observability` · **Status:** Not started

- Structured Logging
- Metrics
- Distributed Tracing and OpenTelemetry
- Monitoring and Alerting
- Error Tracking

## 22. Linux, Networking and Servers — `linux-and-servers`

### 22.1 Linux for Developers

**Slug:** `linux-for-developers` · **Status:** Not started

- Linux File System Structure
- File and Directory Commands
- Users, Groups and Permissions
- Processes and Services
- Package Management
- Disk, Memory and CPU Monitoring
- Logs and Log Rotation
- Shell Scripting Basics

### 22.2 Networking for Developers

**Slug:** `networking-for-developers` · **Status:** Not started

- IP Addresses and Subnet Basics
- Ports and Sockets
- DNS Lookup
- Networking Commands: ping, curl, dig, ss and traceroute
- Firewalls
- SSH and Key-Based Authentication

### 22.3 Web Servers, Reverse Proxies and Domains

**Slug:** `web-servers-and-reverse-proxies` · **Status:** Not started

- Nginx Fundamentals
- Reverse Proxy Configuration
- Application Servers: Gunicorn, Uvicorn and PM2
- Process Managers and systemd Services
- Domain and DNS Configuration
- TLS Certificates with Let's Encrypt

## 23. Containers, CI/CD and Cloud Deployment — `devops-and-cloud`

### 23.1 Docker

**Slug:** `docker` · **Status:** Not started

- Why Containers
- Images and Containers
- Dockerfile
- Building and Running Containers
- Ports, Volumes and Environment Variables
- Docker Networks
- Docker Compose
- Multi-Stage Builds
- Persisting Database Data
- Container Logs and Troubleshooting
- Container Security Basics

### 23.2 Kubernetes Fundamentals

**Slug:** `kubernetes-fundamentals` · **Status:** Not started

- Why Kubernetes
- Pods, Deployments and ReplicaSets
- Services and Ingress
- ConfigMaps and Secrets
- Scaling and Rolling Updates
- kubectl Basics

### 23.3 CI/CD

**Slug:** `ci-cd` · **Status:** Not started

- Continuous Integration vs Continuous Delivery and Deployment
- CI/CD Pipeline Stages
- GitHub Actions
- Automated Linting and Tests
- Build Artifacts and Container Registries
- Environments, Secrets and Deployment Approvals

### 23.4 Deployment

**Slug:** `deployment` · **Status:** Not started

- Development, Staging and Production Environments
- Build-Time vs Runtime Configuration
- Database Migrations During Deployment
- Static and Media File Hosting
- Deployment Strategies: Rolling, Blue-Green and Canary
- Rollback Strategy
- Backups and Disaster Recovery

### 23.5 Cloud Fundamentals for Developers

**Slug:** `cloud-fundamentals` · **Status:** Not started

- IaaS, PaaS, SaaS and Serverless
- Virtual Machines
- Object Storage
- Managed Databases
- Load Balancers and CDNs in the Cloud
- IAM and Access Permissions
- AWS, Azure and Google Cloud Equivalents
- Infrastructure as Code with Terraform
- Cost Awareness and Resource Monitoring

### 23.6 Hosting and End-to-End Deployment

**Slug:** `hosting-and-end-to-end-deployment` · **Status:** Not started

- Frontend Hosting Platforms
- Backend Hosting Platforms
- Deploying a Full-Stack Application Step by Step
- Post-Deployment Checklist

## 24. AI-Assisted and Agentic Software Development — `ai-assisted-development`

### 24.1 LLM Fundamentals for Developers

**Slug:** `llm-fundamentals` · **Status:** Not started

- How Large Language Models Work
- Tokens and Context Windows
- Sampling Parameters: Temperature and Others
- Capabilities and Limitations: Hallucination and Knowledge Cutoff
- Choosing a Model: Capability, Latency and Cost
- Embeddings

### 24.2 AI Coding Assistants

**Slug:** `ai-coding-assistants` · **Status:** Not started

- Types of AI Coding Tools: Completion, Chat and Agents
- Claude Code, GitHub Copilot and Cursor
- Prompting for Code
- Giving Project Context: Instruction Files such as CLAUDE.md and AGENTS.md
- Reviewing and Verifying AI-Generated Code
- Privacy, Security and Licensing Concerns

### 24.3 Agentic Development Workflows

**Slug:** `agentic-development-workflows` · **Status:** Not started

- What Makes a Coding Agent Agentic
- Explore, Plan, Implement and Verify
- Breaking Work into Agent-Sized Tasks
- Tests and Type Checks as Guardrails
- Git Workflows with Agents
- Subagents and Parallel Agents
- Permissions, Sandboxing and Hooks
- When Not to Use an Agent

### 24.4 Building LLM-Powered Features

**Slug:** `building-llm-features` · **Status:** Not started

- Calling an LLM API
- System Prompts and Prompt Engineering
- Streaming Responses
- Structured Output with JSON Schemas
- Tool Use and Function Calling
- Prompt Caching, Cost and Latency
- Error Handling and Rate Limits

### 24.5 Retrieval-Augmented Generation (RAG)

**Slug:** `retrieval-augmented-generation` · **Status:** Not started

- Why RAG
- Chunking Documents
- Vector Databases and pgvector
- Retrieval, Hybrid Search and Reranking
- Building a RAG Pipeline
- Evaluating RAG Quality

### 24.6 Building AI Agents

**Slug:** `building-ai-agents` · **Status:** Not started

- The Agent Loop
- Designing Tools for Agents
- Model Context Protocol (MCP)
- Memory and State
- Multi-Agent Orchestration
- Human-in-the-Loop and Guardrails

### 24.7 Evaluating and Securing AI Features

**Slug:** `evaluating-and-securing-ai` · **Status:** Not started

- Evaluations (Evals)
- Prompt Injection
- Data Leakage and Sensitive Information
- Validating Model Output
- Observability for LLM Applications
- Responsible AI Practices
