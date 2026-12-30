// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is hosted on Cloudflare Workers at https://aiderg.org.
// SITE_URL can override the address (e.g. for a staging copy).
export default defineConfig({
  site: process.env.SITE_URL || 'https://aiderg.org',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
