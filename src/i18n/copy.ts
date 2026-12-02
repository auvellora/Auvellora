// All the words on the site, in English and Swedish, come from one file:
// i18n/auvellora-sv-review.md. Every line there has an ID (for example
// HOME-10) with an "EN:" and an "SV:" version, and the pages ask for their
// words by ID. Change a line there and both language versions follow on the
// next build. A missing ID stops the build with a message naming it.
import raw from "../../i18n/auvellora-sv-review.md?raw";
import { EMAIL } from "../site";

export type Lang = "en" | "sv";
export const LANGS: Lang[] = ["en", "sv"];

interface Entry {
  /** The description after the ID, e.g. "Heading" or "List item". */
  note: string;
  en: string;
  sv: string;
}

const COPY = new Map<string, Entry>();
const ENTRY = /^\*\*([A-Z][A-Z0-9-]*-\d+)\*\*(.*)\n- EN: (.*)\n- SV: (.*)$/gm;
for (const m of raw.replace(/\r\n?/g, "\n").matchAll(ENTRY)) {
  COPY.set(m[1], {
    note: m[2].replace(/^\s*-\s*/, "").trim(),
    en: m[3].trim(),
    sv: m[4].trim(),
  });
}

/** True for an ID such as "HOME-10" or "FORM-WD-03" (not for ordinary words). */
export const isCopyId = (value: string) => /^[A-Z]+(?:-[A-Z]+)*-\d+$/.test(value);

/** The words for one language: t("HOME-10"), t.list(...), t.lines(...), t.text(...). */
export function copy(lang: Lang) {
  const t = (id: string, vars: Record<string, string> = {}) => {
    const entry = COPY.get(id);
    if (!entry) throw new Error(`No text with the ID ${id} in i18n/auvellora-sv-review.md`);
    const values: Record<string, string> = { email: EMAIL, ...vars };
    return entry[lang].replace(/\{([a-z ]+)\}/g, (all, key: string) => values[key] ?? all);
  };
  return Object.assign(t, {
    lang,
    /** An entry written as "A · B · C", as a list. */
    list: (id: string) => t(id).split(" · "),
    /** A two-line entry written as "line one / line two". */
    lines: (id: string) => t(id).split(" / "),
    /** A field that holds either words (used as they are) or an ID. */
    text: (value: string) => (isCopyId(value) ? t(value) : value),
  });
}
export type Copy = ReturnType<typeof copy>;

// ── Language from the address ──────────────────────────────────
// English lives at the root (/story/), Swedish under /sv/ (/sv/story/).

export const langOf = (url: URL): Lang => (/^\/sv(\/|$)/.test(url.pathname) ? "sv" : "en");

/** "/story/" in the given language: "/story/" or "/sv/story/". */
export const localePath = (lang: Lang, path: string) => (lang === "sv" ? `/sv${path}` : path);

/** The current page in the other (or the same) language. */
export const pathIn = (lang: Lang, url: URL) =>
  localePath(lang, url.pathname.replace(/^\/sv(?=\/|$)/, "") || "/");

/** For getStaticPaths: build each page once at the root and once under /sv/. */
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: "sv" } }];

/** "2026-12-02" as "2 December 2026" or "2 december 2026". */
export const formatDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

// ── Legal pages ────────────────────────────────────────────────
// The Privacy Policy (PRIV-…) and Terms of Sale (TERMS-…) are built from their
// lines in order. The description after each ID says what the line is:
// Heading, Subheading, Text/Intro, List item or Numbered step.

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Text with the email address and web addresses (www.…) turned into links. */
export const linkify = (s: string) =>
  escapeHtml(s)
    .replaceAll(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)
    .replace(/\bwww\.[a-z0-9.-]+\.[a-z]{2,}\b/gi, (m) => `<a href="https://${m}">${m}</a>`);

export type LegalBlock =
  | { kind: "h2" | "h3" | "p"; html: string }
  | { kind: "ul" | "ol"; items: string[] };

export function legalBlocks(prefix: "PRIV" | "TERMS", lang: Lang): LegalBlock[] {
  const t = copy(lang);
  const blocks: LegalBlock[] = [];
  for (const [id, { note }] of COPY) {
    if (!id.startsWith(`${prefix}-`)) continue;
    const kind = /^Subheading/.test(note) ? "h3"
      : /^Heading/.test(note) ? "h2"
      : /^List item/.test(note) ? "ul"
      : /^Numbered step/.test(note) ? "ol"
      : /^(Text|Intro)/.test(note) ? "p"
      : null; // page title, search description, page heading: used elsewhere
    if (!kind) continue;
    const html = linkify(t(id));
    const last = blocks.at(-1);
    if (kind === "ul" || kind === "ol") {
      if (last && last.kind === kind) last.items.push(html);
      else blocks.push({ kind, items: [html] });
    } else {
      blocks.push({ kind, html });
    }
  }
  return blocks;
}
