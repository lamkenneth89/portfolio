// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Where this build will be served, base path included. GitHub Pages is the
// default (https://lamkenneth89.github.io/portfolio/); Cloudflare Pages serves
// from the root of its own host, so its project sets SITE_URL. Host and base
// both come from this one value so they cannot disagree.
// Every internal href goes through src/lib/url.ts; never hard-code a leading "/".
if (process.env.CF_PAGES && !process.env.SITE_URL) {
  // Without it the build would look fine and 404 on every asset once deployed.
  throw new Error('Set SITE_URL in the Cloudflare Pages project, e.g. https://<project>.pages.dev');
}
const deployUrl = new URL(process.env.SITE_URL ?? 'https://lamkenneth89.github.io/portfolio');

export default defineConfig({
  site: deployUrl.origin,
  base: deployUrl.pathname,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
