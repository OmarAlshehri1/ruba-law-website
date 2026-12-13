# Phase 01B — Owner-selected Hero B image refinement

13 December 2026 · Omar Alshehri / VelonWeb

## Decision and scope

The owner selected Hero B — Cinematic Brand. This supersedes Phase 01's recommendation of A. B is now the default at `/` and `/en`; `/preview/b` and `/en/preview/b` remain equivalent explicit previews. A is preserved at `/preview/a` and `/en/preview/a` for internal comparison, without experiment navigation links. All prototype routes remain noindex and local. This phase does not approve final imagery authenticity, copy, launch or remaining-page implementation.

## Exact source and processing

Original: `/Users/omaralshehri/All/Velonweb Websites/Ruba-law.com/IMG_6865.PNG`.

The 7288×4088 PNG was visually inspected using a proportional 1600px preview generated directly from the original. The full original exceeded the image-view tool's transport limit; no visual conclusions were based on its filename alone. The preview showed the scales, gold R/column monogram, leather chair, library, books and open desk. The original remains untouched outside the repository.

`scripts/prepare-hero-b-image.mjs` creates proportional derivatives at 640, 960, 1440, 1920 and 2560 pixels wide. AVIF uses quality 76, 4:4:4 chroma; WebP quality 94. No crop, recoloring, retouching, artificial gradient, generated replacement or dark overlay is baked into the assets. Output sizes range from about 20 KB for the smallest AVIF to 200 KB for the largest WebP. The original's checksum, dimensions and each derivative's dimensions/bytes are recorded in `public/concepts/cinematic-library/sources.json`.

A native responsive picture source set selects AVIF or WebP, with an eager, high-priority Next Image fallback. Files are served directly to avoid a second lossy encoding pass. At 1× screenshot density the observed requests were 1440px AVIF on desktop, 960px at 1280 and 640px at tablet/mobile. The wider derivatives support higher-density screens. Browser frame aspect ratio follows the source, subject only to subpixel/integer output rounding and the existing decorative corner mask.

Provenance is described neutrally: client-provided image, authenticity unverified. The visible caption says this in Arabic/English. Neither the image nor its filename is treated as proof of a real office or authentic photography. The previous IMG_6875 derivative is retained as historical material and is no longer referenced by Hero B.

## Integration refinements

The approved typography, dark/ivory identity, stepped frame, headline reading mattes, native-scroll choreography, bounded pointer response and interactive services remain. The original motion controller and service implementation were not redesigned.

- Removed the previous desaturation filter to preserve the supplied image's colors.
- Used a landscape window at the original aspect ratio across desktop, tablet and mobile, instead of forcing this landscape asset into the previous narrow crop.
- Adjusted the desktop image by 22px and tablet image by 12px vertically after inspecting actual renders. This keeps the image's gold monogram clear of the Arabic headline matte.
- Moved the neutral provenance caption below the image so it does not cover the open book or desk details. Added only the space needed for that caption and framing.
- Repositioned the small decorative motif to compensate for the slightly taller desktop image integration; it stays clear of the introduction.
- Kept all essential service titles and summaries visible without hover/click. Hero A is unchanged apart from the shared default selection now choosing B.

Leome & Partners remains the established creative/motion benchmark from Phase 00/01. This focused phase preserves the previously reviewed choreography rather than introducing a new visual direction.

## Review and validation

Actual Arabic and English captures at 1440, 1280, 768, 390 and 360px were inspected, including full-size desktop/mobile views and a ten-case comparison sheet. The package includes hero/full-page captures, selected reduced-motion states, before/after images from the actual Phase 01 B build and two short real browser recordings. The mobile landscape adaptation preserves the scales, monogram, chair and books rather than removing them through a portrait crop. Existing stepped corner masking and modest scroll zoom remain intentional parts of the approved composition.

Validation results are retained in the sibling review package: production build, strict TypeScript, ESLint, 11 unit/component tests and 32 Playwright tests. The browser suite includes all 30 existing checks plus two project runs of the new default-B/responsive-image checks. It verifies root language switching retains B, A remains available, both defaults use the selected responsive assets without a filter, frame proportions match, captions remain visible and B respects reduced motion. Existing keyboard/touch, service visibility, overflow, no-JavaScript, geometry, accessibility and lifecycle checks remain in the suite. The dependency audit reports zero vulnerabilities; no dependencies or global tools were changed.

Chrome desktop and emulated touch were used; this is not physical-device or complete cross-browser certification. Photography authenticity, approved bilingual legal naming/copy and vector branding still require confirmation, as previously documented.

## Local review and reproduction

- Default Arabic: http://127.0.0.1:3000/
- Default English: http://127.0.0.1:3000/en
- Explicit B: `/preview/b`, `/en/preview/b`
- Internal A: `/preview/a`, `/en/preview/a`

Use Node 24.24.0. Run `npm run build` then `npm run start`. `npm run review:capture` captures the focused Phase 01B matrix and real browser videos. `npm run review:package` builds the offline HTML index and verifies the ZIP using Python's standard library and existing ffmpeg/ffprobe tools. Historical Phase 01 capture remains available through `npm run review:capture:phase01`.

Review folder: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-01b-visual-review`.
ZIP: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-01b-visual-review.zip`.

Stop at final visual approval of this updated Hero B. No push, deployment, WordPress/DNS changes or additional pages.
