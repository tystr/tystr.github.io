import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tylerstroud.com',
  build: { inlineStylesheets: 'always' }, // no separate CSS request
  redirects: {
    // Pages from the old site that now live on the home page
    '/about': '/',
    '/contact': '/',
  },
});
