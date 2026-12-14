# Ruba Law — deployment handoff

Bilingual production-readiness candidate by Omar Alshehri / VelonWeb. The approved Phase 04 appearance is preserved. Technical SEO, nonce CSP and fail-closed launch controls are implemented. **Local only; migration/content approvals remain launch blockers. Nothing deployed.**

See [DEPLOYMENT.md](DEPLOYMENT.md) for the exact Vercel import settings, safe indexing controls, Bluehost/email checklist and remaining launch gates. GitHub push is authorized in Phase 06; deployment/DNS/indexing changes remain owner actions.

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

Internal comparisons are disabled by default. `RUBA_INTERNAL_PREVIEWS=true` enables historical A/B routes only outside Vercel production, for regression tests. Current defaults retain noindex metadata/headers, robots exclusion and an empty sitemap. These are not access controls; use future Vercel Deployment Protection for review deployments.

## Typography and architecture

Almarai 300/400/700/800 is self-hosted as optimized WOFF2 with the official OFL 1.1 licence and source/derivative hashes. Body text uses 400, headings 700, with Almarai-specific size, wrapping and leading refinements. English Source Serif 4 is preserved. The header and mobile menu show only the actual original R symbol, with accessible brand/home naming.

A closed-by-default native dialog and small first-party bootstrap draw eight contours traced from the actual client artwork, then resolve its original gold finish. Thresholded geometry matches the source mask exactly (IoU 1.0). Playback lasts 2.6 seconds, starts once per tab session and supports Skip, Escape, reduced motion, interruption cleanup, unavailable storage and no JavaScript. The page remains server-rendered and resources load immediately. Existing GSAP coordinates the hero entrance. See [implementation decisions](docs/15-phase-04-brand-and-entrance-decisions.md).

Separate Arabic/English root layouts render correct `lang`/`dir`. Catch-all page routes resolve a strict content catalogue. Pages now render on demand to support fresh CSP nonces; HTML is private/no-store, with content/resources still server-rendered immediately. Unknown paths produce localized actual 404 responses. Server Components contain the content; only header, motion wrapper and error recovery controls are client components. The same header/footer serve every page, with active navigation, real page links and equivalent-page language switches. Verified 308 normalization handles slashless paths and www/non-www, including combined requests without chains and with query retention. Unknown WordPress paths are not redirected speculatively.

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

For the complete historical regression suite, let Playwright start its own server (configured with the local A/B opt-in), or start a dedicated test server with `RUBA_INTERNAL_PREVIEWS=true npm run start`. A running default server intentionally returns 404 for A/B paths. Separate clean production-mode checks confirm those routes are disabled.

Build before typecheck; do not run both against the same `.next` tree concurrently. Browser projects use installed Google Chrome desktop/touch mobile, Playwright Firefox and WebKit. The two Layout Instability API tests run only in Chromium; other engine geometry/font/a11y tests still run. CI is prepared but has not run remotely.

## Review artifacts

With the production server running (`npm run build`, then `npm run start`):

```sh
npm run review:research
python3 scripts/audit-public-wordpress.py  # read-only public HTTP, no bypass
npm run review:crawl
node scripts/check-production-http.mjs
npm run review:capture
npm run review:measure
npm run review:lighthouse  # external isolated tool; docs/20
npm run review:secrets
npm run review:package
npm run review:check
```

Measurements should run without concurrent browser workloads. Artifacts live outside Git at `../ruba-law-phase-05-production-readiness/`, including the offline `index.html`. The sibling archive is `ruba-law-phase-05-production-readiness.zip`. Packaging requires Python 3 and completed test/crawl/performance/Lighthouse/clean-production evidence. It verifies results, ZIP integrity and per-file SHA-256 hashes. Credentials, ignored environment files, backups and historical removed assets are excluded.

Historical Phase 01/01B/02/03/04 scripts remain explicitly named; do not regenerate old packages against the new implementation. Review scripts browse localhost and never submit forms or send messages to the firm.

See [completion report](docs/21-phase-05-production-readiness-report.md) for exact results, limitations and approval gates. Official naming, copy/translations, team information, photo rights and final legal policies require owner/counsel approval. Full migration inventory, public SEO/schema/sitemap, production hosting/data flows and any future form delivery remain pre-release work.

Phase 06 authorizes the GitHub push. Deployment, WordPress/DNS changes and production cutover remain owner-controlled actions subject to the launch gates.


## Launch controls and owner runbook

Copy `.env.example` only for local configuration; defaults remain disabled. Indexing requires production runtime, Vercel production and explicit launch/content approval flags. Legal drafts have a separate gate. Rebuild with approved settings only during a separately authorized launch; do not enable indexing now. No analytics or credentials are needed.

[SEO and migration audit](docs/17-phase-05-seo-and-migration-audit.md), [keyword/client register](docs/18-phase-05-keywords-and-client-approval.md), [security/accessibility decisions](docs/19-phase-05-security-accessibility-and-architecture.md) and [launch/email/rollback runbook](docs/20-phase-05-launch-and-rollback-runbook.md) document the remaining owner actions. Full legacy exports, identity/address/content/legal/image approvals and email DNS review are required before cutover. Do not deploy, alter WordPress/DNS/Google properties or cancel hosting without separate authorization.
