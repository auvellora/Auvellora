import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each Element is one Markdown file in src/content/elements/.
// To add a piece to the site, copy a file, change the front-matter, drop in a
// photo. The home page, the Elements page and the piece's own page all update
// on the next build.
//
// The text fields hold either an ID from i18n/auvellora-sv-review.md (for
// example "CARD-02"), so the words come from there in English and Swedish, or
// the words themselves, which are then shown in both languages until they are
// given IDs (the build warns about that).
const text = z.string();

const elements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/elements" }),
  schema: z.object({
    name: z.string(),
    type: text, // e.g. "Floor lamp"
    // Browser tab / Google title. With an ID: the whole title, e.g.
    // "Rise - Handmade wooden floor lamp | Auvellora". Left out, it is built
    // from seoTitle: "<name> - <seoTitle> | Auvellora" (or "Handmade <type>").
    pageTitle: text.optional(),
    seoTitle: z.string().optional(),
    order: z.number(), // display order
    // Main photo: used on the cards and first on the piece's page.
    // The room photo works best here; it blends with the rest of the site.
    image: z.string(),
    // Picture shown when the page is shared on Facebook, WhatsApp...: a
    // 1200 x 630 card made by tools/share-cards/make.sh. Left out = the main photo.
    shareImage: z.string().optional(),
    alt: text,
    tagline: text, // one line under the name on cards
    lead: text, // one-paragraph intro on the piece's own page
    // Search description (Google, shared links). Left out = the lead.
    description: text.optional(),
    // Second paragraph. Left out = the Markdown text below the front-matter.
    text: text.optional(),
    size: text.optional(), // left out = no size row
    // One ID or line ("Found branch · wooden pegs"), or a list of words.
    materials: z.union([text, z.array(z.string())]),
    light: text.optional(),
    note: text.optional(), // e.g. "Indoor use"
    // For a piece that is no longer available (sold, given away): a line
    // saying so, shown as an "Availability" row (PDP-10). The "Price on
    // request" line is then left out, and search engines and AI assistants are
    // told the same (structured data, llms.txt). Left out = available to order.
    availability: text.optional(),
    // Line above the "Ask about this piece" button. Left out = the shared one
    // (PDP-06): "Every piece is one of a kind. We choose the branch together."
    closing: text.optional(),
    // The button's words. Left out = "Ask about this piece" (PDP-07).
    button: text.optional(),
    // Further photos on the piece's page, in order (studio shot, close-ups).
    morePhotos: z.array(z.object({ src: z.string(), alt: text })).optional(),
    // Video of the piece being made, shown silently on a loop after the main
    // photo: the file, its first frame (poster) and what it shows (label, for
    // screen readers), and optionally the date it was added, for search
    // engines ("2026-12-20"; left out = 2026-12-15). Files go in
    // public/videos/; see the README.
    video: z.object({ src: z.string(), poster: z.string(), label: text, added: z.string().optional() }).optional(),
    // true = sold: a "Sold" label on its cards and page (PDP-11), no "Price on
    // request" line, the line above the button says it has found its new home
    // (PDP-12) and the button leads to the Elements page (PDP-13) instead of the
    // contact form. The page, photos and words stay as they are.
    sold: z.boolean().default(false),
    // true = kept ready but not shown anywhere on the site.
    hidden: z.boolean().default(false),
  }),
});

export const collections = { elements };
