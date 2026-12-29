/**
 * Turns the built site into the redirects GitHub Pages serves at the old
 * address, https://lamkenneth89.github.io/portfolio/. Run after the build:
 * dist/ in, dist-redirects/ out. The Pages workflow deploys the output.
 *
 * GitHub Pages cannot send a real 301, so each page is a stub. The script moves
 * the visitor and keeps the query string and #hash — the links on LinkedIn and
 * the CV carry UTM tags. Without JavaScript the meta refresh does it. The
 * canonical tells search engines where the page went, and the share tags are
 * copied so an old link pasted into a chat still previews.
 */
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'dist-redirects');
const OLD_BASE = '/portfolio';

const stub = ({ head, target, script }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head}
<script>${script}</script>
<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
</head>
<body><p>This site has moved to <a href="${target}">${target}</a>.</p></body>
</html>
`;

await rm(OUT, { recursive: true, force: true });

const files = await readdir(DIST, { recursive: true });
const pages = files.filter((f) => path.basename(f) === 'index.html');
let origin;

for (const page of pages) {
  const html = await readFile(path.join(DIST, page), 'utf8');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/);
  if (!canonical) throw new Error(`${page} has no canonical URL to redirect to`);
  const target = canonical[1];
  origin = new URL(target).origin;

  const head = [
    html.match(/<title>[^<]*<\/title>/)?.[0],
    canonical[0],
    ...(html.match(/<meta (?:name="(?:description|twitter:)|property="og:)[^>]*>/g) ?? []),
  ]
    .filter(Boolean)
    .join('\n');
  const script = `location.replace(${JSON.stringify(target)}+location.search+location.hash)`;

  await mkdir(path.dirname(path.join(OUT, page)), { recursive: true });
  await writeFile(path.join(OUT, page), stub({ head, target, script }));
}
if (!origin) throw new Error('dist/ has no pages — run the build first');

// Any other old path goes to the same path on the new site, whose 404 page
// takes over if it never existed.
await writeFile(
  path.join(OUT, '404.html'),
  stub({
    head: '<title>This site has moved</title>\n<meta name="robots" content="noindex">',
    target: `${origin}/`,
    script: `location.replace(${JSON.stringify(origin)}+(location.pathname.replace(${new RegExp(`^${OLD_BASE}(?=/|$)`)},'')||'/')+location.search+location.hash)`,
  }),
);

// Links already shared point their preview image at the old host.
for (const dir of ['og', 'images/opt/og']) {
  await cp(path.join(DIST, dir), path.join(OUT, dir), { recursive: true });
}

console.log(`[redirects] ${pages.length} page(s) + 404 -> ${origin}`);
