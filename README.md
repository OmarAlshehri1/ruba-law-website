# Ruba Law — Phase 04

Complete bilingual local website by Omar Alshehri / VelonWeb. Almarai typography, original standalone R headers and the signature first-entry introduction are ready for final visual approval. **Local only; nothing deployed.**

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

Almarai 300/400/700/800 is self-hosted as optimized WOFF2 with the official OFL 1.1 licence and source/derivative hashes. Body text uses 400, headings 700, with Almarai-specific size, wrapping and leading refinements. English Source Serif 4 is preserved. The header and mobile menu show only the actual original R symbol, with accessible brand/home naming.

A closed-by-default native dialog and small first-party bootstrap draw eight contours traced from the actual client artwork, then resolve its original gold finish. Thresholded geometry matches the source mask exactly (IoU 1.0). Playback lasts 2.6 seconds, starts once per tab session and supports Skip, Escape, reduced motion, interruption cleanup, unavailable storage and no JavaScript. The page remains server-rendered and resources load immediately. Existing GSAP coordinates the hero entrance. See [implementation decisions](docs/15-phase-04-brand-and-entrance-decisions.md).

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
npm run review:capture:identity
npm run review:record
npm run review:measure
npm run review:package
npm run review:check
```

Measurements should run without concurrent browser workloads. Artifacts live outside Git at `../ruba-law-phase-04-final-visual-review/`, including the offline `index.html`. The sibling archive is `ruba-law-phase-04-final-visual-review.zip`. Packaging requires Python 3 and ffmpeg; verifies the 84-case matrix and complete browser suite, then checks ZIP integrity and per-file SHA-256 hashes. Duplicate raw videos stay outside the curated ZIP.

Historical Phase 01/01B/02/03 scripts remain explicitly named; do not regenerate old packages against the new implementation. Review scripts browse localhost and never submit forms or send messages to the firm.

See [completion report](docs/16-phase-04-final-visual-review.md) for exact results, limitations and approval gates. Official naming, copy/translations, team information, photo rights and final legal policies require owner/counsel approval. Full migration inventory, public SEO/schema/sitemap, production hosting/data flows and any future form delivery remain pre-release work.

No push, deployment, WordPress/DNS change or production cutover is authorized. Stop for final visual approval.
