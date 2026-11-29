// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site lives at https://irdk101.github.io/Portfolio/ (Pages paths are case-sensitive and match the repo name).
// If the repo is renamed to IRDK101.github.io, set BASE to '/' (that's the only change).
const SITE = 'https://irdk101.github.io';
const BASE = '/Portfolio';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: false },
  // Inline all CSS: it's small, and it removes render-blocking requests.
  build: { inlineStylesheets: 'always' },
});
