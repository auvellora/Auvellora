// /llms.txt - a short plain-text summary of the site for AI assistants
// (ChatGPT, Perplexity, Claude and others), following the llms.txt convention.
// Built from the same content as the pages, so it stays up to date.
import type { APIRoute } from "astro";
import { getElements, pieceText } from "../elements";
import { EMAIL } from "../site";
import { copy } from "../i18n/copy";
import { FAQ, FAQ_ANCHOR } from "../faq";
import { makingOfPath, videoLength } from "../video";

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const elements = await getElements();
  const t = copy("en");
  const pieces = elements
    .map((e) => {
      const p = pieceText(e, t);
      const facts = [p.size, p.materials.join(", "), p.light].filter(Boolean).join("; ");
      // A piece that has found its home says so, with the offer of a similar one.
      const taken = p.sold
        ? ` Sold: ${p.closing}`
        : p.availability
          ? ` Not available: ${p.availability} ${p.closing}`
          : "";
      return `- [${e.data.name}](${abs(`/elements/${e.id}/`)}): ${p.type}. ${p.lead} (${facts}.)${taken}`;
    })
    .join("\n");
  const videos = elements
    .map((e) => ({ e, v: pieceText(e, t).video }))
    .filter(({ v }) => v)
    .map(({ e, v }) => `- [${v!.name}](${abs(makingOfPath(e.id))}): ${v!.label} (${videoLength(v!.src)}, no sound).`)
    .join("\n");
  const questions = FAQ.map((f) => `- **${t(f.q)}** ${t(f.a)}`).join("\n");

  const text = `# Auvellora

> Objects and interiors from reclaimed wood. Made in Latvia, one at a time.

Auvellora shapes found branches and reclaimed wood into handmade lighting, home objects and whole interiors, by hand in Latvia. Every piece is one of a kind. Prices are on request; enquiries by email to ${EMAIL} or through the contact page.

## Elements (finished pieces)

${pieces}

## Making-of videos

${videos}

## Questions and answers

${questions}

(Also on the [home page](${abs(`/#${FAQ_ANCHOR}`)}).)

## Pages

- [Elements](${abs("/elements/")}): all finished pieces.
- [Interiors](${abs("/interiors/")}): commissions at any scale, from a single piece to a whole house: feature walls, shelving, room dividers, headboards, stairs, ceiling details, gardens and terraces.
- [Story](${abs("/story/")}): how Auvellora finds wood and makes each piece by hand.
- [Contact](${abs("/contact/")}): ask about a piece or an interior project.
- [Terms of Sale](${abs("/terms/")}) and [Privacy Policy](${abs("/privacy/")}).

## In Swedish

The whole site is also in Swedish, at the same addresses under [/sv/](${abs("/sv/")}), for example ${abs("/sv/elements/")}.
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
