import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH let the same code deploy to GitHub Pages (preview)
// and to the real domain (production) without edits.
//   GitHub Pages preview: SITE_URL=https://razilue.github.io BASE_PATH=/liveflolife-site
//   Production:           SITE_URL=https://liveflolife.com   BASE_PATH=/
const site = process.env.SITE_URL || 'https://liveflolife.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // keep the legacy redirect stubs and the 404 out of the sitemap
      filter: (page) => !/\/(properties|perfect-home-finder|buyers-guide|sellers-guide|mortgage-calculator|blog|404)\/?$/.test(page),
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
