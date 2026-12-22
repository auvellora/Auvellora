# Auvellora - website

A small multi-page site for Auvellora (objects and interiors from reclaimed
wood), built with [Astro](https://astro.build). Static output - deploys free.

The site is in **English** (auvellora.eu/...) and **Swedish**
(auvellora.eu/sv/...): every page exists in both, with an EN / SV switch in the
header that leads to the same page in the other language.

## Run it locally

You need Node 18+.

```bash
npm install       # once
npm run dev        # dev server at http://localhost:4321
```

## Build for production

```bash
npm run build      # outputs a static site to  dist/
npm run preview    # preview that build locally
```

Everything in `dist/` is plain HTML/CSS/JS - no server required.

## Go live: Cloudflare Pages + auvellora.eu (free)

**Done on 3 December 2026:** the site runs on Cloudflare Pages (project
`auvellora`, also at auvellora.pages.dev), auvellora.eu uses Cloudflare's
nameservers (julian / miki.ns.cloudflare.com, set at GoDaddy), and `www`
redirects to the main address. The steps below are kept for reference.

**1. Hosting.** In the Cloudflare dashboard: Workers & Pages > Create
application > at the bottom, "Continue to Pages" (Cloudflare now calls Pages
"legacy" and suggests Workers; Pages is still supported and this site is set
up for it) > Import an existing Git repository > GitHub > choose
`auvellora/Auvellora` > Begin setup, then (project name `auvellora`):

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | (leave empty) |

The Node version comes from `.node-version`. Every save to `main` then
updates the live site by itself in a minute or two, and other branches get
their own preview address. The `*.pages.dev` addresses are kept out of search
results (`public/_headers`).

**2. Domain.** Cloudflare > Domains > Onboard a domain > `auvellora.eu`
(Free plan). In the list of DNS records it copied from GoDaddy, delete the
ones for `auvellora.eu` and `www` (they point to GoDaddy's parking page). If
GoDaddy has DNSSEC turned on for the domain, turn it off first. Cloudflare
shows two nameservers: in GoDaddy (My Products > auvellora.eu > DNS >
Nameservers > Change > "I'll use my own nameservers") replace GoDaddy's with
those two. It usually takes effect within a few hours, at most a day; Cloudflare
emails when the domain is active. The domain stays registered at GoDaddy.

**3. Connect them.** In the Pages project: Custom domains > add
`auvellora.eu`, then `www.auvellora.eu`. To send `www` visitors to the main
address: Rules > Redirect Rules > template "Redirect from WWW to root".

**4. Check.** Open the site on a phone and a computer, in both languages; try
a missing address (it shows "page not found" in the right language); send a
test enquiry. Cloudflare's "Email Address Obfuscation" (Scrape Shield) may
change how the email address is written in the page source; the site works
either way, and it can be turned off there.

**5. Tell Google.** Google Search Console > add `auvellora.eu` (Domain; the
check is a DNS record Cloudflare can add for you) > Sitemaps > `sitemap.xml`.
Then test an Element page in Google's Rich Results Test.

**6. Tell Bing.** Bing Webmaster Tools > Import from Google Search Console
(done 2026-12-17: site, sitemap and all 22 pages submitted). Bing matters for
AI search: ChatGPT search, Microsoft Copilot and DuckDuckGo use its results.

`public/_headers` also sets the browser security rules (Content-Security-Policy
and others) and long caching for fonts and code. Other hosts (Netlify, Vercel)
can serve `dist/` too, but they ignore that file.

## Edit content - no code needed

**All the words on the site, in both languages, are in one file:
`i18n/auvellora-sv-review.md`.** Every line there has an ID (for example
`HOME-10`) with an `EN:` and an `SV:` version; the pages ask for their words by
ID (`src/i18n/copy.ts`). Change a line and both language versions follow on the
next build. Keep the format: `**ID** - description`, then `- EN: ...` and
`- SV: ...` on the next two lines. A missing ID stops the build with a message
naming it. The same file is the one to give a translator or an AI tool for
review: corrections come back by ID.

The Privacy Policy and Terms of Sale are built from their lines in order
(`PRIV-...`, `TERMS-...`): the description after each ID says whether the line
is a Heading, Subheading, Text, List item or Numbered step. The email address
and web addresses (www....) in them become links automatically.

Each Element is one Markdown file in **`src/content/elements/`** (`rise.md`,
`keeper.md`...). It holds the photos and the order, and the IDs of its words in
the copy file (type, tagline, description, size, materials, light...). To add a
piece, copy a file, drop a photo in `public/images/`, add its lines to the copy
file and put their IDs in the new file. Plain English words also work in place
of an ID: they are then shown in both languages until they are translated, and
the build warns about it. The home page (up to six pieces), the Elements page
and the piece's own page update on the next build.

A piece that is no longer available (sold, given away) stays on the site with
`availability:` set, like `trinity.md`: its page shows an "Availability" row
with that line instead of "Price on request", `button:` changes the button's
words (for example "Request a similar piece"), and search engines and AI
assistants are told the same. `description:` sets its own Google description
(left out = the first paragraph).

A sold piece gets `sold: true`, like `drift.md`: a "Sold" label on its cards
and page, no "Price on request", the line "This one-of-a-kind element has found
its new home." above the button, and the button "Explore available elements"
to the Elements page (copy lines PDP-11 to PDP-13). Its page, photos, words,
address and Google title stay as they were.

The `concept-*.md` files hold placeholder pieces from the approved copy. They
have `hidden: true`, so they appear nowhere on the site. When a piece is made
and photographed, give it a name, a photo and its lines in the copy file, and
change `hidden: true` to `hidden: false`.

Copy rules: short hyphens "-" (never long dashes), no prices - every piece is
"Price on request".

The Interiors page has room for project photos. To add one, put the photo in
`public/images/` and add it to `projectPhotos` near the top of
`src/pages/[...lang]/interiors.astro` (the comment there shows how).

The six pieces from the first, Latvian version of the site are kept in
`archive/latvian-collection/`. The site doesn't read that folder.

## Contact details and the form

The email address is set once in **`src/site.ts`** and used everywhere. So are
the Instagram, Facebook and Pinterest profiles and the Etsy shop (`SOCIAL`): they're linked in the footer
and listed in the home page's structured data, which tells Google the profiles
and the site are the same Auvellora.

A static site can't send email by itself, so the form sends enquiries through
**Formspree** (formspree.io, free plan, account auvellora@gmail.com). The
form's address is `FORM_ENDPOINT` in `src/site.ts`; enquiries can also be read
in the Formspree dashboard. If `FORM_ENDPOINT` is emptied, **Send enquiry**
opens the visitor's own email app with their message already written out to
the email address instead, so no enquiry is lost.

Each enquiry arrives by email with an English subject such as
"Enquiry: An interior project (from Anna)", marked "[SV]" when it came from the
Swedish site, and a "language" line saying which language to reply in. A
hidden spam trap (`_gotcha`) drops messages from robots.

"Ask about this piece" opens the contact page with the topic chosen and
the message started.

## Policies and business details

- **Privacy Policy** and **Terms of Sale** (with the withdrawal form), in both
  languages: their text is in the copy file (see above). Both are linked at the
  bottom of every page, and the contact form links to the Privacy Policy. The
  Swedish versions name the Swedish authorities (IMY, Konsument Europa) for
  Swedish readers.
- The business details shown on both pages (legal name, registration number,
  registered address, VAT number) and the "Last updated" date are set once in
  **`src/site.ts`** (`COMPANY`, `POLICIES_UPDATED`). While they are empty
  (no company registered yet) the pages simply say "Auvellora, based in
  Latvia"; filled-in details appear automatically. The seller's full name and
  address must still be given in every written offer and invoice.
- The fonts are served from the site itself (`public/fonts/`,
  `src/styles/fonts.css`) and the site sets no cookies, so no cookie banner is
  needed. Visitor statistics come from **Cloudflare Web Analytics**, which uses
  no cookies: Cloudflare adds its small counting script to the pages by itself
  (turned on in the Pages project > Metrics), and the numbers are in the
  Cloudflare dashboard (Workers & Pages > auvellora > Metrics). The Privacy
  Policy names it (PRIV-09, PRIV-18) and `public/_headers` allows it. If tools
  that use cookies, or embedded videos from other services, are ever added,
  update the Privacy Policy and add a consent banner first.

## Search engines and AI assistants (SEO / GEO)

- **Page titles** and **search snippets** come from the copy file (the
  "Page title" and "Search description" lines of each page; for Elements the
  `pageTitle` and `lead` IDs). Keep titles under about 60 characters.
- **Languages**: every page tells search engines about its other-language
  version (`hreflang`), and the sitemap lists both, so Google can show Swedish
  searchers the Swedish page.
- **Structured data** (schema.org): every Element page describes itself as a
  Product (name, description, photos, materials, size, light, made in Latvia)
  with a breadcrumb; Home describes Auvellora as an Organization. Check a page
  with Google's Rich Results Test once the site is live.
- **/sitemap.xml**, **/robots.txt** and **/llms.txt** (a plain-text summary
  for AI assistants) are built automatically from the content
  (`src/pages/*.ts`). They use the address in `astro.config.mjs` (`site:`).
- **Share images**: the picture shown when a page is shared (Facebook,
  Messenger, WhatsApp, LinkedIn...) is a 1200 x 630 card in
  `public/images/share/`: the dark brand panel with the logo next to a photo.
  Each page passes `image=` to the layout (Elements: `shareImage:` in their
  file; without one they share their main photo). `tools/share-cards/make.sh`
  makes the cards (it needs Microsoft Edge and ffmpeg); to make one for a new
  Element, add a line to its list and run it again.
- **Questions and answers**: the home page has a "Questions" section with seven
  questions (also given to search engines as FAQPage structured data, and in
  `llms.txt`); each Element page shows the four about ordering, with a link to
  the rest. The words are FAQ-01 to FAQ-20 in the copy file (section 18); which
  questions go where is in `src/faq.ts`. Keep the answers factual: they repeat
  the Terms of Sale, the Story and the Interiors page.
- **Telling Bing about changes (IndexNow)**: after a change is live, run
  `bash tools/indexnow/ping.sh` (every page) or give it the changed paths,
  e.g. `bash tools/indexnow/ping.sh /elements/rise/ /sv/elements/rise/`. Bing
  (and Yandex, Seznam, Naver) then visit those pages again within days instead
  of weeks. The text file named after the key in `public/` proves the site is
  ours: keep it.
- **Videos for search engines**: each making-of video has its own page,
  `/elements/<piece>/making-of/` (`src/pages/[...lang]/elements/[slug]/making-of.astro`),
  where the video is the main thing: Google only shows videos in its results
  from pages like that. That page describes the video in its structured data
  (VideoObject) and in `sitemap.xml`, with its name (SITE-06, "The making of
  Rise"), its description (the video's label), its first frame and its
  length, which is read from the file itself (`src/video.ts`). The same video
  still plays on the piece's page, with a link to its making-of page (VID-06);
  the home page video is set in `src/video.ts` (`HOME_VIDEO`): since
  2026-12-22 a short mix from forest to workshop (`home.mp4`, 720 x 960,
  about 5 MB), which shows no one piece and so isn't described to search
  engines. A new Element
  with a `video:` gets its making-of page automatically.

## Still to check

- **Photos**: the story photo is small (about 250 px wide). Swap in a
  full-resolution file with the same name when you have it.
- **Videos**: the top of the home page and each Element page show a silent
  video of the piece being made, on a loop (`src/components/LoopVideo.astro`).
  The files are in `public/videos/`: `<name>-making.mp4` (600 x 800, about
  4.5-6 MB, no sound) and `<name>-making-poster.jpg`, its first frame, shown
  while it loads and to visitors who ask their device for less motion. A video
  loads only when it comes on screen and pauses when scrolled away. Each
  Element names its video under `video:` in its file in `src/content/elements/`,
  with an ID (e.g. RISE-09) that describes it for screen readers; the home
  page uses HOME-06. To swap a video, replace both files with the same names
  (upright, 3 wide by 4 tall, kept small) and update the description; its
  length for search engines follows by itself.
- **Interiors** has one photo and two empty frames. Real project photos will
  make that page much stronger.

## Type & colour

- Display: **Fraunces**. Body: **Hanken Grotesk**. Both served from the site itself, and
  both cover the full Latvian set (ā č ē ģ ī ķ ļ ņ š ū ž) for a later Latvian version.
- Palette sampled from the logo files: ink `#1E1A17`, bone `#E5DBCF`,
  amber `#C58A3D` (the 2700 K light). Tokens live in `src/styles/global.css`.

## Structure

```
src/
  site.ts               email address, social profiles, business details, contact form setting
  video.ts              the home page video; videos described for search engines
  faq.ts                the questions and answers: which ones, where (words in the copy file)
  components/NotFound.astro  "page not found" (pages/404.astro, pages/sv/404.astro)
  i18n/copy.ts          reads the words from i18n/auvellora-sv-review.md
  content/elements/     one .md file per Element
  content.config.ts     Element fields
  layouts/Base.astro    <head>, language tags, fonts, menu + footer
  layouts/Legal.astro   Privacy Policy + Terms of Sale, built from the copy file
  components/           Nav (phone menu, EN / SV switch), Footer, BranchDivider, ElementCard
  pages/
    [...lang]/          every page, built twice: at / (English) and /sv/ (Swedish)
      index.astro               home
      elements/index.astro      all Elements
      elements/[slug].astro     one page per Element (generated)
      interiors.astro           commissions at any scale
      story.astro               story + how it's made
      contact.astro             contact + form
      privacy.astro, terms.astro
    sitemap.xml.ts, robots.txt.ts, llms.txt.ts
  styles/global.css     design tokens, base, shared page parts
i18n/
  auvellora-sv-review.md  ALL the site's words, English + Swedish, by ID
public/images/          photos, logos, branch marks; share/ = pictures for shared links
public/videos/          the making-of videos and their first frames
tools/share-cards/      makes the pictures in public/images/share/
tools/indexnow/ping.sh  tells Bing which pages changed (run after a change is live)
public/_headers         security + caching rules for Cloudflare Pages
public/favicon.ico, apple-touch-icon.png, icon-*.png, site.webmanifest   site icons
archive/                the first, Latvian collection; unused-images/ = old pictures, not published
```
