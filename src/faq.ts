// Questions and answers ("Good to know"). The words are in
// i18n/auvellora-sv-review.md (section 18, FAQ-07 to FAQ-20).
// - Home page: all of them, also as structured data (schema.org FAQPage) for
//   search engines and AI assistants. Marked up there only, as Google asks
//   when the same questions appear on several pages.
// - Each Element page: the ones about ordering (PIECE_FAQ).
// - /llms.txt: all of them, in English.
// To add a question, add its two lines to the copy file and a line here.
import type { Copy } from "./i18n/copy";

export const FAQ = [
  { key: "order", q: "FAQ-07", a: "FAQ-08" },
  { key: "price", q: "FAQ-09", a: "FAQ-10" },
  { key: "adapt", q: "FAQ-11", a: "FAQ-12" },
  { key: "time", q: "FAQ-13", a: "FAQ-14" },
  { key: "delivery", q: "FAQ-15", a: "FAQ-16" },
  { key: "wood", q: "FAQ-17", a: "FAQ-18" },
  { key: "interiors", q: "FAQ-19", a: "FAQ-20" },
] as const;

export type FaqKey = (typeof FAQ)[number]["key"];

/** The questions shown on each Element page, in this order. */
export const PIECE_FAQ: FaqKey[] = ["order", "adapt", "time", "delivery"];

/** Where the questions are on the home page: /#questions, /sv/#questions. */
export const FAQ_ANCHOR = "questions";

/** schema.org FAQPage with every question, in one language. */
export function faqJsonLd(t: Copy) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: t.lang,
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: t(f.q),
      acceptedAnswer: { "@type": "Answer", text: t(f.a) },
    })),
  };
}
