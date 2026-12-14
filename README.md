# Ruba Law — Phase 03

Complete bilingual local website by Omar Alshehri / VelonWeb. Corporate Arabic typography and internal pages are ready for final visual/content approval. **Local only; nothing deployed.**

## Run

Use Node 24.24.0 (`.nvmrc`) and npm; do not change working global tools.

```sh
npm ci
npm run dev
```

Arabic homepage: http://127.0.0.1:3000/ · English: http://127.0.0.1:3000/en

| Page | Arabic | English |
|---|---|---|
| Firm | `/the-firm` | `/en/the-firm` |
| Team, preserved WordPress URL | `/about` | `/en/about` |
| Practice index, preserved URL | `/practice-area` | `/en/practice-area` |
| Contact, preserved URL | `/contact` | `/en/contact` |
| Privacy draft | `/privacy` | `/en/privacy` |
| Terms draft | `/terms` | `/en/terms` |

Seven detail pages under `/practice-area/` and `/en/practice-area/`: `corporate`, `legal-advice`, `contracts`, `litigation`, `documentation-registration`, `enforcement`, `committees`. Stable page identities, equivalent-language routing and the full register are in [docs/13](docs/13-phase-03-content-and-route-register.md).

Internal comparisons remain at `/preview/a`, `/preview/b` and the equivalent `/en/preview/` routes; not linked in main navigation. All routes retain noindex metadata, X-Robots-Tag and robots exclusion. These are not access controls.

## Typography and architecture

Noto Sans Arabic 400/500/600 replaces the previous Arabic family after actual Aramco/SABIC computed-style inspection and licensed browser comparisons. Files are self-hosted WOFF2 subsets with OFL 1.1 notices and source hashes. English Source Serif 4 and the supplied raster logo remain unchanged. Reference proprietary fonts were not copied. See [typography audit](docs/12-phase-03-arabic-typography-audit.md).

Separate Arabic/English root layouts render correct `lang`/`dir`. Catch-all page routes resolve a strict content catalogue and statically generate the 26 internal pages. Unknown paths produce localized actual 404 responses. Server Components contain the content; only header, motion wrapper and error recovery controls are client components. The same header/footer serve every page, with active navigation, real page links and equivalent-page language switches. The former firm-page redirect is removed. A consistent slashless policy normalizes trailing-slash forms in one hop.

The approved full-bleed Hero B uses the exact client IMG_6865.PNG with the existing neutral overlay and responsive cropping. The firm page lazily uses another responsive derivative of the same scene, with a provenance caption. No invented portraits, clients, testimonials or credentials. No submission forms, simulated success states, authentication, databases or tracking integrations.

Service titles and summaries stay visible. Internal layouts include editorial firm imagery, typography-led profiles, an asymmetric directory, three related service-detail structures, contact details and quiet legal documents. Scoped GSAP geometry respects reduced motion, touch and cleanup. One-hour font caching avoids needless repeated revalidation; content-versioned URLs are required before long immutable public caching.

## Validate

```sh
npm run lint
npm run test:unit
npm run build
npm run typecheck
npx playwright install --with-deps chrome firefox webkit
npm run test:e2e
npm audit
```

Build before typecheck; do not run both against the same `.next` tree concurrently. Browser projects use installed Google Chrome desktop/touch mobile, Playwright Firefox and WebKit. The two Layout Instability API tests run only in Chromium; other engine geometry/font/a11y tests still run. CI is prepared but has not run remotely.

## Review artifacts

With the production server running (`npm run build`, then `npm run start`):

```sh
npm run review:capture
npm run review:capture:browsers
npm run review:record
npm run review:measure
npm run review:package
npm run review:check
```

Measurements should run without concurrent browser workloads. Artifacts live outside Git at `../ruba-law-phase-03-complete-website-review/`, including the offline `index.html`. The sibling archive is `ruba-law-phase-03-complete-website-review.zip`. Packaging requires Python 3 and ffmpeg; verifies the 84-case matrix and complete browser suite, then checks ZIP integrity and per-file SHA-256 hashes. Duplicate raw videos stay outside the curated ZIP.

Historical Phase 01/01B/02 scripts remain explicitly named; do not regenerate old packages against the new implementation. Review scripts browse localhost and never submit forms or send messages to the firm.

See [completion report](docs/14-phase-03-complete-website-review.md) for exact results, limitations and approval gates. Official naming, copy/translations, team information, photo rights and final legal policies require owner/counsel approval. Full migration inventory, public SEO/schema/sitemap, production hosting/data flows and any future form delivery remain pre-release work.

No push, deployment, WordPress/DNS change or production cutover is authorized. Stop for final visual approval.
