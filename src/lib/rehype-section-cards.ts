import type { Element, ElementContent, Root, RootContent } from "hast";

import { examLabel } from "@/config/exams";

// Groups a topic's rendered notes into cards, so the start and end of every subtopic is easy to
// see (styled by `.subtopic-card` in globals.css):
//
//   <section class="subtopic-card">            one card per `## Subtopic {#id}` section
//     <header class="subtopic-card-header">
//       <h2 id="…"><span class="subtopic-number">1</span> Title</h2>
//       <ul class="subtopic-exams">…</ul>      the subtopic's exam tags from category.json
//     </header>
//     …the section's content…
//   </section>
//
// The closing `## References {#references}` section becomes a <details> element that is closed
// initially and opens and closes on click, without JavaScript. Content before the first `##`
// (topics without subtopics) becomes one card without a header — or, with `conceptCards` (pages
// with `layout: concepts`), one card per `###` concept.

export type SectionInfo = {
  /** Subtopic ID, the same as the `##` heading's ID. */
  id: string;
  /** 1-based position of the subtopic in category.json. */
  number: number;
  exams: string[];
};

export type SectionCardsOptions = {
  sections: SectionInfo[];
  /** Split the content before the first `##` into one card per `###` heading. */
  conceptCards?: boolean;
};

// Card-title icons on `layout: concepts` pages (shapes from Lucide, ISC licence, already a
// dependency): a lightbulb for concept cards, a question bubble for Interview Questions and an
// open book for References. Styled by `.card-title-icon` in globals.css.
const ICONS: Record<"concept" | "questions" | "references", string[]> = {
  concept: [
    "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
    "M9 18h6",
    "M10 22h4",
  ],
  questions: [
    "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
    "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
    "M12 17h.01",
  ],
  references: [
    "M12 5v16",
    "M16 13h2",
    "M16 9h2",
    "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
    "M6 13h2",
    "M6 9h2",
  ],
};

function titleIcon(kind: keyof typeof ICONS): Element {
  const svg = element(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ariaHidden: "true",
    },
    ICONS[kind].map((d) => element("path", { d }, []))
  );
  return element("span", { className: ["card-title-icon"], ariaHidden: "true" }, [svg]);
}

const isH3 = (node: RootContent): node is Element =>
  node.type === "element" && node.tagName === "h3";

/** Splits nodes into groups that each start at a `###` heading (leading content forms its own group). */
function splitAtH3(nodes: RootContent[]): RootContent[][] {
  const groups: RootContent[][] = [[]];
  for (const node of nodes) {
    if (isH3(node) && groups.at(-1)!.length > 0) groups.push([]);
    groups.at(-1)!.push(node);
  }
  return groups;
}

const element = (
  tagName: string,
  properties: Element["properties"],
  children: ElementContent[]
): Element => ({ type: "element", tagName, properties, children });

const isH2 = (node: RootContent): node is Element =>
  node.type === "element" && node.tagName === "h2";

/** Drops whitespace-only text nodes at the edges, so empty leading content makes no card. */
function hasContent(nodes: RootContent[]) {
  return nodes.some((node) => node.type !== "text" || node.value.trim() !== "");
}

function examList(exams: string[]): Element {
  return element(
    "ul",
    { className: ["subtopic-exams"], ariaLabel: "Examinations" },
    exams.map((exam) =>
      element("li", {}, [
        element("span", { className: ["exam-tag"], title: examLabel(exam) }, [
          { type: "text", value: exam },
        ]),
      ])
    )
  );
}

function subtopicCard(heading: Element, body: RootContent[], info: SectionInfo | undefined): Element {
  if (info) {
    heading.children.unshift(
      element("span", { className: ["subtopic-number"], ariaHidden: "true" }, [
        { type: "text", value: String(info.number) },
      ]),
      { type: "text", value: " " }
    );
  }
  const header = element("header", { className: ["subtopic-card-header"] }, [
    heading,
    ...(info && info.exams.length > 0 ? [examList(info.exams)] : []),
  ]);
  return element(
    "section",
    { className: ["subtopic-card"], ariaLabelledBy: [String(heading.properties.id ?? "")] },
    [header, ...(body as ElementContent[])]
  );
}

function referencesCard(heading: Element, body: RootContent[]): Element {
  return element("details", { className: ["references-card"] }, [
    element("summary", { className: ["references-summary"] }, [heading]),
    element("div", { className: ["references-body"] }, body as ElementContent[]),
  ]);
}

export function rehypeSectionCards({ sections, conceptCards = false }: SectionCardsOptions) {
  const byId = new Map(sections.map((section) => [section.id, section]));

  return (tree: Root) => {
    const result: RootContent[] = [];
    let heading: Element | null = null;
    let body: RootContent[] = [];

    const flush = () => {
      if (heading) {
        const id = String(heading.properties.id ?? "");
        if (conceptCards && (id === "interview-questions" || id === "references")) {
          heading.children.unshift(titleIcon(id === "references" ? "references" : "questions"));
        }
        result.push(id === "references" ? referencesCard(heading, body) : subtopicCard(heading, body, byId.get(id)));
      } else if (hasContent(body)) {
        for (const group of conceptCards ? splitAtH3(body) : [body]) {
          if (hasContent(group)) {
            const first = group.find((node) => node.type === "element");
            if (conceptCards && first && isH3(first)) first.children.unshift(titleIcon("concept"));
            result.push(element("section", { className: ["subtopic-card"] }, group as ElementContent[]));
          }
        }
      }
      body = [];
    };

    for (const node of tree.children) {
      if (isH2(node)) {
        flush();
        heading = node;
      } else {
        body.push(node);
      }
    }
    flush();
    tree.children = result;
  };
}
