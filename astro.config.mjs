// @ts-check
import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  site: 'https://iybrid.com.au',
  // Output about.html rather than about/index.html so the v3 URLs keep working
  // on the cPanel host without rewrite rules.
  build: {
    format: 'file',
  },
  env: {
    schema: {
      // Where the contact and support forms send messages (task 9). Public on purpose:
      // it ends up in the page HTML. Leave unset and the forms open the visitor's email app.
      // See README → "Contact form".
      PUBLIC_CONTACT_FORM_ENDPOINT: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});
