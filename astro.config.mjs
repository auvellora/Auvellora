// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, renameSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The Swedish "page not found" page must be the file sv/404.html, so the host
// (Cloudflare Pages) shows it for missing addresses under /sv/. Astro writes it
// as sv/404/index.html; this moves it into place after each build.
const swedishNotFound = {
  name: 'swedish-not-found',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const from = fileURLToPath(new URL('sv/404/index.html', dir));
      if (!existsSync(from)) return;
      renameSync(from, fileURLToPath(new URL('sv/404.html', dir)));
      rmSync(fileURLToPath(new URL('sv/404/', dir)), { recursive: true, force: true });
    },
  },
};

// The site's live address. Used for canonical links, the sitemap, robots.txt,
// llms.txt, share previews and structured data.
export default defineConfig({
  site: 'https://auvellora.eu',
  integrations: [swedishNotFound],
});
