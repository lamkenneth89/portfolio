// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Served from the root of its own host by Cloudflare Workers (wrangler.jsonc).
// The old address, https://lamkenneth89.github.io/portfolio/, only redirects
// here: scripts/make-redirects.mjs. Moving to a custom domain means changing
// `site`. Internal hrefs go through src/lib/url.ts, so a base path still works.
export default defineConfig({
  site: 'https://portfolio.lamkenneth89.workers.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
