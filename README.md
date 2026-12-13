# Ruba Law — Phase 02

Complete bilingual homepage by Omar Alshehri / VelonWeb. The approved Cinematic Brand direction now uses the exact client image as a full-bleed hero. **Awaiting owner visual and content approval. Local only.**

## Run

Use Node 24.24.0 (`.nvmrc`) and npm; no global tool changes are required.

```sh
npm ci
npm run dev
```

Arabic: http://127.0.0.1:3000/ · English: http://127.0.0.1:3000/en

Internal comparison: `/preview/a` and `/en/preview/a`. Explicit B comparison: `/preview/b` and `/en/preview/b`. These routes are not linked in public navigation. All routes retain noindex metadata, X-Robots-Tag and robots exclusion; these are not access controls.

## Architecture and scope

Server-rendered cinematic hero, editorial introduction, seven asymmetric service panels, approach, three published team profiles, contact and compact footer. Only the header and scoped GSAP motion scene are client components. Separate root layouts provide Arabic RTL and English LTR; language links perform full document navigation and preserve comparison variants. Brand navigation disables speculative prefetch. The reserved `/the-firm` and `/en/the-firm` URLs temporarily redirect to the equivalent homepage approach section. No full internal page is built.

The hero uses proportionate AVIF/WebP derivatives of the exact client `IMG_6865.PNG`, CSS cover cropping, a neutral 35% black overlay and cover-aware image selection. No generated replacement, recolouring or retouching. Authenticity remains unverified. The supplied monogram is retained. Self-hosted IBM Plex Sans Arabic and Source Serif 4 subsets include OFL notices in `public/fonts/`.

All essential service content remains visible at rest, without JavaScript, hover or clicks. Controls animate geometry only. Reduced motion restores static geometry, disables transitions and retains functional menus and buttons. No forms, databases, authentication, external tracking or added dependencies. Unverified clients, testimonials, social accounts, statistics and portraits are omitted.

See [content approval register](docs/10-phase-02-content-approval.md), [review report](docs/11-phase-02-homepage-review.md) and [image provenance](public/ASSET-PROVENANCE.md). Earlier reports remain historical; the owner's Phase 02 full-bleed request supersedes the former framed composition.

## Validate

```sh
npm run lint
npm run test:unit
npm run build
npm run typecheck
npx playwright install chromium firefox webkit
npm run test:e2e
npm audit
```

Tests use installed Google Chrome for desktop/touch mobile, plus Playwright Firefox and WebKit. Install Chrome with `npx playwright install chrome` if absent. Build before typecheck because Next generates route types. Do not run builds/typechecks concurrently against the same `.next` directory. Layout Instability API measurements run in Chromium; other engines still receive geometry, routing, interaction and accessibility checks.

## Local review artifacts

Run a production build and local server, then:

```sh
npm run review:capture
npm run review:capture:browsers
npm run review:record
npm run review:measure
npm run review:package
```

Run measurements alone, without other browser/test workloads. Three cold lab runs per locale/width use 4× CPU slowdown, 1.6 Mbps download and 150 ms configured latency. These are lab measurements, not field Core Web Vitals or Lighthouse scores.

Artifacts and the offline HTML index live at `../ruba-law-phase-02-homepage-review/`; the ZIP is the sibling `ruba-law-phase-02-homepage-review.zip`. Packaging requires ffmpeg and Python 3, verifies the 16-case capture matrix and passing browser results, and hashes archived files. Originals, duplicate raw videos and large review artifacts stay outside Git. Capture scripts only browse the local preview and never submit forms or contact WordPress.

Historical capture tools remain under explicitly named Phase 01/01B scripts. Do not regenerate those historical packages against the Phase 02 implementation.

No push, deployment, WordPress/DNS changes or full internal-page implementation. Stop for owner approval.
