import { getCollection, type CollectionEntry } from "astro:content";
import { isCopyId, type Copy } from "./i18n/copy";

/** The Elements shown on the site, in display order. Pieces with
 *  `hidden: true` (not yet made or photographed) are left out everywhere. */
export async function getElements() {
  return (await getCollection("elements", ({ data }) => !data.hidden)).sort(
    (a, b) => a.data.order - b.data.order
  );
}

const warned = new Set<string>();

/** A piece's words in one language (see src/content.config.ts). */
export function pieceText(entry: CollectionEntry<"elements">, t: Copy) {
  const d = entry.data;
  const untranslated: string[] = [];
  const tx = (field: string, value: string) => {
    if (t.lang !== "en" && !isCopyId(value)) untranslated.push(field);
    return t.text(value);
  };
  const opt = (field: string, value?: string) => (value ? tx(field, value) : undefined);

  const type = tx("type", d.type);
  const words = {
    type,
    alt: tx("alt", d.alt),
    tagline: tx("tagline", d.tagline),
    lead: tx("lead", d.lead),
    description: d.description ? tx("description", d.description) : tx("lead", d.lead),
    text: opt("text", d.text),
    size: opt("size", d.size),
    materials: Array.isArray(d.materials)
      ? d.materials.map((m) => tx("materials", m))
      : tx("materials", d.materials).split(" · "),
    light: opt("light", d.light),
    note: opt("note", d.note),
    availability: opt("availability", d.availability),
    // A sold piece (sold: true) says so and points to the pieces still available.
    sold: d.sold ? t("PDP-11") : undefined,
    closing: d.sold ? t("PDP-12") : d.closing ? tx("closing", d.closing) : t("PDP-06"),
    button: d.sold ? t("PDP-13") : d.button ? tx("button", d.button) : t("PDP-07"),
    title: d.pageTitle
      ? tx("pageTitle", d.pageTitle)
      : `${d.name} - ${d.seoTitle ?? `Handmade ${type.toLowerCase()}`} | Auvellora`,
    photos: (d.morePhotos ?? []).map((p) => ({ src: p.src, alt: tx("morePhotos", p.alt) })),
    video: d.video && {
      src: d.video.src,
      poster: d.video.poster,
      label: tx("video", d.video.label),
      added: d.video.added,
      name: t("SITE-06", { name: d.name }), // "The making of Rise", for search engines
    },
  };
  if (untranslated.length && !warned.has(entry.id)) {
    warned.add(entry.id);
    console.warn(
      `[copy] ${entry.id}: no Swedish text yet for ${[...new Set(untranslated)].join(", ")}. ` +
        `Add these lines to i18n/auvellora-sv-review.md and use their IDs in src/content/elements/${entry.id}.md.`
    );
  }
  return words;
}
