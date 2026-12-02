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

## Deploy (free)

Any of these host the `dist/` folder for €0:

- **Cloudflare Pages** - connect the repo, build command `npm run build`, output `dist`.
- **Netlify** - connect the repo (same settings), or drag the `dist/` folder onto app.netlify.com/drop.
- **Vercel** - import the repo; it detects Astro automatically.

The domain is **auvellora.eu** (registered at GoDaddy). Point it at the host,
and keep `site:` in `astro.config.mjs` in step with the live address.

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
the build warns about it. The home page, the Elements page and the piece's own
page update on the next build.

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

The email address is set once in **`src/site.ts`** and used everywhere.

A static site can't send email by itself. Until a form service is set,
**Send enquiry** opens the visitor's own email app with their message already
written out to that address, so no enquiry is lost. To receive enquiries
straight from the form instead, set `FORM_ENDPOINT` in `src/site.ts`:

- **Formspree** - create a free form at formspree.io and paste its URL.
- **Netlify Forms** - if the site is hosted on Netlify.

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
- The site loads nothing from other companies: the fonts are served from
  `public/fonts/` (`src/styles/fonts.css`), and there are no cookies or
  analytics, so no cookie banner is needed. If analytics or embedded videos
  from other services are ever added, update the Privacy Policy and add a
  consent banner first.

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
- **Share images**: each page passes `image=` to the layout; Elements use their
  main photo.

## Still to check

- **Photos**: the hero and story photos are small (about 330 px and 250 px
  wide). Swap in full-resolution files with the same names when you have them.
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
  site.ts               email address, business details, contact form setting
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
public/images/          photos, logos, branch marks
archive/                the first, Latvian collection
```
