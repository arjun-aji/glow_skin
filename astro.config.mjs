import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Placeholder site URL used for sitemap generation and canonical/OG URLs.
  // Replace with your production domain before deploying.
  site: 'https://glowskinclinic.example',
  output: 'static',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'always',
  },
});
