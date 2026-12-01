// /llms.txt - a short plain-text summary of the site for AI assistants
// (ChatGPT, Perplexity, Claude and others), following the llms.txt convention.
// Built from the same content as the pages, so it stays up to date.
import type { APIRoute } from "astro";
import { getElements } from "../elements";
import { EMAIL } from "../site";

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const elements = await getElements();
  const pieces = elements
    .map((e) => {
      const d = e.data;
      const facts = [d.size, d.materials.join(", "), d.light].filter(Boolean).join("; ");
      return `- [${d.name}](${abs(`/elements/${e.id}/`)}): ${d.type}. ${d.lead} (${facts}.)`;
    })
    .join("\n");

  const text = `# Auvellora

> Objects and interiors from reclaimed wood. Made in Latvia, one at a time.

Auvellora shapes found branches and reclaimed wood into handmade lighting, home objects and whole interiors, by hand in Latvia. Every piece is one of a kind. Prices are on request; enquiries by email to ${EMAIL} or through the contact page.

## Elements (finished pieces)

${pieces}

## Pages

- [Elements](${abs("/elements/")}): all finished pieces.
- [Interiors](${abs("/interiors/")}): commissions at any scale, from a single piece to a whole house: feature walls, shelving, room dividers, headboards, stairs, ceiling details, gardens and terraces.
- [Story](${abs("/story/")}): how Auvellora finds wood and makes each piece by hand.
- [Contact](${abs("/contact/")}): ask about a piece or an interior project.
- [Terms of Sale](${abs("/terms/")}) and [Privacy Policy](${abs("/privacy/")}).
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
