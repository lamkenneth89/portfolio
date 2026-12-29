// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Where this build will be served, base path included, so host and base cannot
// disagree. Cloudflare Workers serves from the root of its own host and sets
// WORKERS_CI in its builds; every other build is for GitHub Pages.
// Every internal href goes through src/lib/url.ts; never hard-code a leading "/".
const deployUrl = new URL(
  process.env.WORKERS_CI
    ? 'https://portfolio.lamkenneth89.workers.dev'
    : 'https://lamkenneth89.github.io/portfolio',
);

export default defineConfig({
  site: deployUrl.origin,
  base: deployUrl.pathname,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
