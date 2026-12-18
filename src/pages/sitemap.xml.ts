// /sitemap.xml - the list of pages search engines should index, in English
// and Swedish, with each page linked to its other-language version, and the
// video on each making-of page (src/video.ts).
// Built automatically: new Elements appear here as soon as they are shown.
import type { APIRoute } from "astro";
import { getElements, pieceText } from "../elements";
import { LANGS, copy, localePath, type Lang } from "../i18n/copy";
import { makingOfPath, videoSitemap, type SiteVideo } from "../video";

const PAGES = ["/", "/elements/", "/interiors/", "/story/", "/contact/", "/privacy/", "/terms/"];

export const GET: APIRoute = async ({ site }) => {
  const elements = await getElements();
  const paths = [
    ...PAGES,
    ...elements.map((e) => `/elements/${e.id}/`),
    ...elements.filter((e) => e.data.video).map((e) => makingOfPath(e.id)),
  ];
  const abs = (p: string) => new URL(p, site).href;

  // The video on a making-of page, in that page's language.
  const videoOn = (path: string, lang: Lang): SiteVideo | undefined => {
    const entry = elements.find((e) => path === makingOfPath(e.id));
    const video = entry && pieceText(entry, copy(lang)).video;
    return video && { ...video, description: video.label };
  };

  const urls = paths
    .flatMap((p) => {
      const links = [
        ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(l, p))}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p)}"/>`,
      ].join("\n");
      return LANGS.map((l) => {
        const video = videoOn(p, l);
        const videoXml = video ? `${videoSitemap(video, abs)}\n` : "";
        return `  <url>\n    <loc>${abs(localePath(l, p))}</loc>\n${links}\n${videoXml}  </url>`;
      });
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
