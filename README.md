# Ruba Law — Phase 01B

Local bilingual design prototype by Omar Alshehri / VelonWeb. Owner-selected Hero B — Cinematic Brand, within Direction A+. **Image integration awaiting final visual approval.**

## Run

Use Node 24.24.0 (`.nvmrc`) and npm. No global tools need changing.

```sh
npm ci
npm run dev
```

Arabic default: http://127.0.0.1:3000/ · English: http://127.0.0.1:3000/en

| Variant | Arabic | English |
| --- | --- | --- |
| A — Architectural Editorial | `/preview/a` | `/en/preview/a` |
| B — Cinematic Brand Composition | `/preview/b` | `/en/preview/b` |

Every route has noindex metadata and X-Robots-Tag. Robots disallows crawling. Experimental routes are not linked in the site navigation. This is not access control: keep the prototype local. No deployment or production migration is configured.

## Scope and architecture

Server-rendered hero/introduction/seven service summaries/representative transition/contact composition. Separate Arabic/English root layouts set document direction without client detection. Equivalent-page switching retains the hero variant; locale changes use full document navigation. Header and scoped GSAP scene are the only interactive boundaries. Custom CSS layers provide tokens, typography, component rules and responsive overrides. See `docs/08-phase-01-engineering-design-report.md` for decisions, provenance, tests and limitations.

Typography is self-hosted IBM Plex Sans Arabic and Source Serif 4 WOFF2 subsets; OFL notices and exact sources are in `public/fonts/`. No fonts or tracking are requested from third parties at runtime. The monogram is a resized official supplied raster. Hero B uses responsive AVIF/WebP derivatives of the exact supplied `IMG_6865.PNG`, with a neutral authenticity-unverified caption. B is the default at `/` and `/en`; A remains at its internal comparison routes. English naming, translations and editorial copy remain unapproved. No team portraits, client identities, achievement statistics or testimonials have been invented.

## Validation and review

```sh
npm run lint
npm run test:unit
npm run build
npm run typecheck
npx playwright install chrome
npm run test:e2e
npm audit
```

Build precedes typecheck because Next generates route types. Do not run both concurrently against the same `.next` directory. Playwright uses the installed Chrome channel, desktop and emulated touch mobile. If recording support is missing: `npx playwright install ffmpeg`.

Historical Phase 01 tooling: to regenerate the earlier broad review screenshots/video, run a production server (`npm run build && npm run start`), then `npm run review:capture:phase01`. Artifacts write to the sibling `../ruba-law-phase-01-visual-review`, outside tracked source. Set `REVIEW_ORIGIN` only when intentionally using a different local port. Capture scripts never contact WordPress or send form data. After capture, run `python3 scripts/package-review.py` to transcode recordings (requires the available ffmpeg/ffprobe tools), build the offline HTML index and create/verify the sibling ZIP.

No push, deploy, internal-page expansion, DNS change or WordPress modification is authorized by this phase. The next step is visual approval and a content/asset confirmation pass.

## Phase 01B focused review

Use `node scripts/capture-hero-b-review.mjs` against the running production server to capture the current default B in both locales at five widths, plus reduced-motion views and a short real browsing recording. Use `python3 scripts/package-hero-b-review.py` for the focused offline index and ZIP. Artifacts remain in `../ruba-law-phase-01b-visual-review`.

`node scripts/prepare-hero-b-image.mjs` reproducibly encodes the explicitly selected original using the existing Sharp dependency. It preserves image proportions and colors, never edits the original, and records its checksum. See `docs/09-phase-01b-hero-b-refinement.md` for framing, validation and remaining limitations.
