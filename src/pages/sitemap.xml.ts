// /sitemap.xml - the list of pages search engines should index, in English
// and Swedish, with each page linked to its other-language version.
// Built automatically: new Elements appear here as soon as they are shown.
import type { APIRoute } from "astro";
import { getElements } from "../elements";
import { LANGS, localePath } from "../i18n/copy";

const PAGES = ["/", "/elements/", "/interiors/", "/story/", "/contact/", "/privacy/", "/terms/"];

export const GET: APIRoute = async ({ site }) => {
  const elements = await getElements();
  const paths = [...PAGES, ...elements.map((e) => `/elements/${e.id}/`)];
  const abs = (p: string) => new URL(p, site).href;
  const urls = paths
    .flatMap((p) => {
      const links = [
        ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(l, p))}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p)}"/>`,
      ].join("\n");
      return LANGS.map((l) => `  <url>\n    <loc>${abs(localePath(l, p))}</loc>\n${links}\n  </url>`);
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
