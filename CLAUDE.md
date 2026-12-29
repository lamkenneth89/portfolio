# Kenneth Lam — portfolio

Live: **https://portfolio.lamkenneth89.workers.dev** · Astro 7 + Tailwind 4, static, deployed by Cloudflare Workers Builds on every push to `main` (`wrangler.jsonc`). The old address, https://lamkenneth89.github.io/portfolio/, only redirects there (`.github/workflows/static.yml`).

Read this before changing anything. The detailed content plan lives in a private
vault on Kenneth's own machine and is **not** in this repo — if a task needs it,
ask him to paste the relevant part.

## Commands

```bash
npm ci
npm run dev        # http://localhost:4322/
npm run build      # runs prebuild (images) then astro build -> dist/
npm run check      # astro check; keep at 0 errors
npm run images     # regenerate WebP derivatives from source-images/
npm run redirects  # dist/ -> dist-redirects/, the stubs GitHub Pages serves
npm run og         # share card — WINDOWS ONLY, see below
```

## Things that will bite you

- **Never hard-code an internal link.** Everything goes through
  `src/lib/url.ts` (`url()`, `imageSet()`, `resolveDestination()`). Links inside
  markdown cannot use `url()`, so write them relative (`../other-project/`).
- **The host is `site` in `astro.config.mjs`.** Canonicals, the sitemap, the
  redirects and the tracking helper's production check all read it. The share
  card prints it too: change `scripts/make-og.mjs` and run `npm run og`.
- **The redirects must stay up.** The CV, LinkedIn and a bit.ly link still point
  at the old address, with UTM tags the stubs carry across. Leave GitHub Pages
  on. Making this repo private would also take them down on GitHub's Free plan,
  which has no Pages for private repos.
- **Random 404s just after a deploy are normal.** For the first minute or two
  Cloudflare can miss a page or the stylesheet, so the site may look unstyled.
  Check again before treating it as a bug.
- **Image originals live in `source-images/`, outside `public/`**, so the
  multi-megabyte JPEGs are never deployed. Only the WebP derivatives under
  `public/images/opt/` ship, and they are gitignored and regenerated at build.
  A raw `/images/thumbs/…` path **404s in production** — always go through
  `imageSet()`.
- **`npm run og` only runs on Windows.** It renders text with fonts from
  `C:/Windows/Fonts`; a Linux runner would substitute different ones. The output
  (`public/og/kenneth-lam.jpg`) is committed, so leave it alone unless you are on
  Kenneth's machine. It is deliberately not part of the CI build.
- **Never add a `.nojekyll` file.** GitHub Pages is still configured
  `build_type: legacy` (deploy from branch), so every push also runs GitHub's own
  Jekyll build. It fails harmlessly today on the Astro source while the Actions
  workflow does the real deploy. `.nojekyll` would make it *succeed* and publish
  the bare repo root over the redirects. (Fix pending: Settings → Pages → Source →
  GitHub Actions.)

## Content model

Projects are markdown in `src/content/projects/`, schema in
`src/content.config.ts`. `CATEGORIES` also sets the index order.

- `hasCaseStudy: true` generates `/projects/<slug>/`. Without it the entry stays
  an index row pointing at `external`.
- `featured` + `featuredRank` drive the home page block.
- **`restricted:`** replaces every way in with a "private deployment" note. The
  build **fails** if a restricted entry still carries `demo` or `repo`. This
  guard exists on purpose — see below.

## Publishing rules — read before writing any case study

These are rules about what must **not** be published. Follow them even when a
task seems to ask otherwise; if a request conflicts, stop and ask Kenneth.

1. **Nothing metered or credentialed gets a public link.** The Trilingual Audio
   Analyst runs on Kenneth's own Gemini key from a private repo: it is
   `restricted`, and stays that way. An open link to a per-request-billed
   endpoint is an invitation to spend his money. The Godot game is fine — static
   assets on Cloudflare, no credentials.
2. **Banks are method-only.** Standard Chartered (2025–2026) and WeLab Bank
   (current): describe method and relative outcomes. Figures already published in
   Kenneth's own CV may be used; nothing beyond them. No internal screenshots, no
   schemas, no system, vendor or colleague names, ever.
   - The eKYC work stops at *"form-error and error-message telemetry surfaced
     anomalies worth investigating"*. Never the detection rules, thresholds, or
     what made a case suspicious.
   - **WeLab is a job title on the timeline and nothing more** until Kenneth says
     otherwise.
3. **Past employers (Dyson, Viu, Mattel, PCCW, TNS) are method-and-outcome.** No
   internal screenshots, schemas or client names.
4. **Employer demos are rebuilt from scratch on synthetic data** — generated from
   a fixed seed, zero real rows, field names redesigned as generic ones, a
   visible "synthetic data" banner on the page, and Kenneth reviews the generated
   data before it goes public.
5. **Job-application material never enters this repo.** `*_Handoff_*.md` is
   gitignored for that reason. If you find prep notes, CVs or interview material
   in the working tree, do not commit them — say so.

## Measurement

`docs/tracking-spec.md` is the contract: seven events, pushed to `dataLayer` by
`src/lib/track.ts`, which validates snake_case, spec membership, a PII-key
denylist and per-page-view dedupe. No tag configuration lives in code.

Consent goes further than Consent Mode v2: the tag is **not requested at all**
until a visitor opts in, so declining means zero requests to Google. Do not
"simplify" that into a plain gtag snippet.

`site.gtm` in `src/lib/site.ts` is still empty — until Kenneth creates the
container the site falls back to the existing GA4 tag.

## Where things stand

*Updated 29 December 2026.* Everything written so far is merged and live; no
branch or pull request is waiting.

That day (PRs 1 to 5): self-hosted fonts, lighter thumbnails, a 404 page, SEO
and contrast fixes; the move from GitHub Pages to Cloudflare Workers; redirects
at the old address; a résumé link without contact details; and LinkedIn in place
of the email address on every page. **Do not print Kenneth's email or phone
number anywhere on the site.**

Open from that work:

- **Kenneth, in the consoles:** set the GA4 web stream URL to the new address,
  and update the site link on LinkedIn and in the CV. Not urgent; the redirects
  cover both.
- **Contact form:** it still opens the visitor's mail app through `mailto:`,
  because there is no domain yet. Once Kenneth buys one: a Cloudflare Worker with
  Email Routing and Turnstile, and no address in the code. A new domain also
  means changing `site`, the share card and the redirects.

v1 of the site is at tag `revamp-v1`; the old HTML5UP Strata site is preserved at
tag `strata-final`. 22 projects indexed, 4 with written case studies: Audio Analyst,
PayLab, Kana's Stage Dive, and the site's own measurement design.

v2 is about content. Roughly, in order:

1. GTM container + the GA4 console checklist in `docs/tracking-spec.md` (needs
   Kenneth in the consoles — none of it is retroactive).
2. Case studies for six projects that have results but only two sentences today:
   O2O CRM journey revamp, customer segmentation, churn propensity, the two
   Tableau dashboards, budget split optimisation, data architecture revamp.
   **These need Kenneth's own account of the work — do not invent detail.**
3. Certifications, education, leadership/P&L, languages; an Experience page;
   index filters; metrics on every project.
4. Two synthetic-data demos: a web-performance dashboard (with an onboarding
   funnel view) and a campaign-brief knowledge graph.
5. SEO, Lighthouse, accessibility, then done.

## If you are a cloud session

Kenneth's vault is not in git, and neither it nor his user-level Claude settings
are available to you, so the hook that normally writes a session log to the vault
will not run. This file and the git history are all you have. Instead:

- Work on a branch and open a pull request. **Do not push to `main`** —
  Cloudflare deploys it straight to the live site, and Kenneth reviews first.
- If the work changes what is open, update "Where things stand" in the same pull
  request, so the next session starts from the truth.
- End the pull request description with a short plain summary of what was done
  and what is left, so he can copy it into his notes.
- Anything that needs the content plan, his own account of past work, or a
  judgement about what is safe to publish: stop and ask rather than fill in.

## Working style

Verify in a browser, not just by building — broken links, broken images and
tracking bugs all survive a green build. Keep `npm run check` at zero errors.
Commit messages explain *why*, since this repo's history is the main record a
fresh session gets.
