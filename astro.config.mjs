// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iybrid.com.au',
  // Output about.html rather than about/index.html so the v3 URLs keep working
  // on the cPanel host without rewrite rules.
  build: {
    format: 'file',
  },
});
