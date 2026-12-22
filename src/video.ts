// The making-of videos, described for search engines and AI assistants: as
// structured data (schema.org VideoObject) and in the sitemap. Each video has
// its own page, /elements/<piece>/making-of/, where it is the main thing on
// the page: Google only shows videos in its results from pages like that
// ("watch pages"). The same video also plays on the piece's page (and Drift's
// on the home page), but only the making-of page describes it to search engines.
// The length is read from the video file itself, so swapping a file in
// public/videos/ needs no other change here.
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** When the videos first went on the site. A new video can give its own date
 *  (`added:` in the Element's file). */
export const VIDEOS_ADDED = "2026-12-15";

/** The video at the top of the home page: from the forest to the workshop,
 *  a short mix of how the pieces are made (since 2026-12-22; before, Drift
 *  being made). It shows no one piece, so it isn't described to search
 *  engines: each piece's own video is, on its making-of page. */
export const HOME_VIDEO = {
  src: "/videos/home.mp4",
  poster: "/videos/home-poster.jpg",
  label: "HOME-06", // what it shows, in i18n/auvellora-sv-review.md
};

export interface SiteVideo {
  src: string; // "/videos/rise-making.mp4"
  poster: string;
  name: string; // "The making of Rise" (SITE-06)
  description: string; // what the video shows (its label)
  added?: string;
}

/** The address of a piece's making-of page (without the /sv/ for Swedish). */
export const makingOfPath = (id: string) => `/elements/${id}/making-of/`;

const lengths = new Map<string, number>();

/** Length of an MP4 in public/ in whole seconds, from its "mvhd" header. */
export function videoSeconds(src: string): number {
  const known = lengths.get(src);
  if (known !== undefined) return known;
  const file = readFileSync(join(process.cwd(), "public", src));
  const at = file.indexOf("mvhd");
  if (at < 0) throw new Error(`Can't read the length of public${src}: is it an MP4?`);
  const box = at + 4; // version (1 byte), flags (3), then the times
  const v1 = file[box] === 1;
  const timescale = file.readUInt32BE(box + (v1 ? 20 : 12));
  const duration = v1 ? Number(file.readBigUInt64BE(box + 24)) : file.readUInt32BE(box + 16);
  const seconds = Math.round(duration / timescale);
  lengths.set(src, seconds);
  return seconds;
}

/** A video's length as people write it: "0:43". */
export function videoLength(src: string): string {
  const s = videoSeconds(src);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

const withTime = (date: string) => (/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00+02:00` : date);

/** schema.org VideoObject for one video. */
export function videoJsonLd(v: SiteVideo, abs: (path: string) => string) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.name,
    description: v.description,
    thumbnailUrl: [abs(v.poster)],
    contentUrl: abs(v.src),
    // A date alone gets midday Latvian time: Google asks for a time zone.
    uploadDate: withTime(v.added ?? VIDEOS_ADDED),
    duration: `PT${videoSeconds(v.src)}S`,
    publisher: { "@type": "Organization", name: "Auvellora", url: abs("/") },
  };
}

const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** The same video as a <video:video> entry for sitemap.xml. */
export function videoSitemap(v: SiteVideo, abs: (path: string) => string) {
  return [
    "    <video:video>",
    `      <video:thumbnail_loc>${xml(abs(v.poster))}</video:thumbnail_loc>`,
    `      <video:title>${xml(v.name)}</video:title>`,
    `      <video:description>${xml(v.description)}</video:description>`,
    `      <video:content_loc>${xml(abs(v.src))}</video:content_loc>`,
    `      <video:duration>${videoSeconds(v.src)}</video:duration>`,
    `      <video:publication_date>${v.added ?? VIDEOS_ADDED}</video:publication_date>`,
    "    </video:video>",
  ].join("\n");
}
