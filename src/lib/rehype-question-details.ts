import type { Element, ElementContent, Root, RootContent } from "hast";

// On pages with `layout: concepts` in the frontmatter (concept notes plus their interview questions), every
// level-4 question heading and the answer below it become a collapsible card, closed initially,
// that opens and closes on click without JavaScript (styled by `.question-card` in globals.css):
//
//   <details class="question-card">
//     <summary class="question-summary"><h4>What is a closure?</h4></summary>
//     <div class="question-body">…the answer…</div>
//   </details>
//
// Only questions inside the `## Interview Questions {#interview-questions}` section are turned
// into cards; level-4 headings in the concept notes above it stay ordinary sub-headings. The
// answer runs until the next heading of level 4 or higher.

const headingDepth = (node: RootContent): number => {
  if (node.type !== "element") return 0;
  const match = /^h([1-6])$/.exec(node.tagName);
  return match ? Number(match[1]) : 0;
};

const element = (tagName: string, className: string, children: ElementContent[]): Element => ({
  type: "element",
  tagName,
  properties: { className: [className] },
  children,
});

export function rehypeQuestionDetails() {
  return (tree: Root) => {
    const result: RootContent[] = [];
    let question: Element | null = null;
    let answer: RootContent[] = [];
    let inQuestions = false;

    const flush = () => {
      if (question) {
        result.push(
          element("details", "question-card", [
            element("summary", "question-summary", [question]),
            element("div", "question-body", answer as ElementContent[]),
          ])
        );
      }
      question = null;
      answer = [];
    };

    for (const node of tree.children) {
      const depth = headingDepth(node);
      if (depth === 2) inQuestions = (node as Element).properties?.id === "interview-questions";
      if (depth === 4 && inQuestions) {
        flush();
        question = node as Element;
      } else if (depth > 0 && depth < 4) {
        flush();
        result.push(node);
      } else if (question) {
        answer.push(node);
      } else {
        result.push(node);
      }
    }
    flush();
    tree.children = result;
  };
}
