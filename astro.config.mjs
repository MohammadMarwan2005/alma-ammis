// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the real domain before launch (used for the canonical URL and social previews).
  site: 'https://almaammis.com',
  build: { inlineStylesheets: 'always' }, // one small page: inline the CSS, no extra request
});
