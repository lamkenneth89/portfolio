# Kenneth Lam — portfolio

**https://portfolio.lamkenneth89.workers.dev**

Customer and digital analytics, CRM strategy, and the software I build with AI —
written up as case studies rather than a thumbnail wall.

Built with [Astro](https://astro.build) and Tailwind CSS, deployed to
Cloudflare Workers as static assets. The old GitHub Pages address redirects there.
Measurement runs through a validated `dataLayer` helper with
consent-gated tag loading; the tracking contract is in
[`docs/tracking-spec.md`](docs/tracking-spec.md).

```bash
npm ci
npm run dev     # http://localhost:4322/
npm run build
```

The previous single-page version of this site, built on the
[HTML5 UP](https://html5up.net) Strata template, is preserved at the
`strata-final` tag.
