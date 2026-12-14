# Phase 04 — final type, original symbol and entrance decisions

14 December 2026. Owner decisions supersede the Phase 03 Noto selection. No alternative font or whole-site redesign is proposed.

## Almarai

Official reference: https://fonts.google.com/specimen/Almarai. Official source and licence: https://github.com/google/fonts/tree/main/ofl/almarai. Full upstream OFL 1.1 notice is included alongside the self-hosted assets. Google Fonts metadata identifies the available 300/400/700/800 faces; source and derivative SHA-256 hashes are recorded in `public/fonts/almarai/sources.json`.

The original Light, Regular, Bold and ExtraBold TTFs were converted/subset to WOFF2 with existing FontTools 4.51.0, retaining Arabic layout features. No runtime dependency, font CDN or global tool change. Body content uses 400; headings and the menu use the real 700 face. 300 and 800 are available for the specimen and selective future use; 800 is not used broadly on the website. Synthetic font generation remains disabled for Arabic.

The family change includes specific Almarai size/leading/wrapping refinements: desktop hero approximately 42–58px / 1.55; mobile approximately 29–37px / 1.6; section headings approximately 32–43px desktop and 30px mobile; readable supporting copy 18px desktop / 17px mobile where appropriate. Navigation, controls, panel copy, legal text and footer inherit the new Arabic family. No Arabic tracking or newly decorative diacritics. English Source Serif 4 and the existing English hierarchy remain unchanged.

All 28 localized main pages are inspected, with 84 desktop/tablet/mobile full-page captures, narrow-width browser checks, and an offline Almarai specimen showing all four actual weights. Earlier Noto screenshots are retained for before/after review only. Previous unused font files remain historical assets; they are not registered or loaded at runtime.

## Original symbol and reconstruction

The client asset inventory contains raster monograms and full lockups but no suitable supplied SVG. The original transparent monogram `شركة ربى الازوري للمحاماة.PNG` was visually inspected, cropped without changing its artwork, and encoded as a lossless 384px WebP derivative. The header and menu display that actual R/column symbol alone in both languages; accompanying visible wordmarks are removed. The accessible home-link name and full company naming in appropriate content/footer/legal contexts remain.

The animation does not use a font glyph. Eight connected source components were traced at the original crop's 700×636 resolution: three foundation steps, four column elements and the R body with its internal counter. Pixel-centre coordinates include the necessary half-pixel correction. Contours simplify at 0.35 source pixels. Rendering the derived silhouette back to the same resolution matches the thresholded source alpha mask exactly: IoU 1.0, zero differing pixels at alpha threshold 127, union area 169,378 pixels. This is a precise thresholded geometry check, not a claim of independently authenticated or client-issued vector artwork.

The header retains original gold tones and geometry; the animation's restrained gold outlines resolve to the original image's finish. No generic R, recolouring, invented gradient, 3D extrusion or logo redesign. Source hash, crop, output hash and validation are in the asset provenance and external `logo/` evidence. The same original symbol supplies the favicon.

Reproducible helpers: `scripts/trace-brand-symbol.py` (existing local scientific Python environment) and `scripts/prepare-brand-symbol.mjs` (existing Sharp). Scientific Python compatibility aliases are process-local, not global configuration changes. Client originals are read only and remain outside Git.

## Original website inspection

A fresh Chrome browser context visited https://ruba-law.com/. It returned HTTP 403 with a Cloudflare “Just a moment” security challenge. The screenshot, short recording and JSON evidence are preserved. The original WordPress entrance animation could therefore not be observed or timed. No claim is made about its exact behaviour, and no implementation was copied. The new choreography follows the owner's requested concept.

## Choreography

- 0.00–0.25s: full ink field, immediate visible skip control.
- Approximately 0.25–1.65s: actual architectural contours draw in a controlled overlapping sequence; the original gold finish resolves as the contour construction completes.
- Approximately 1.65–2.00s: short completed-mark hold.
- 2.00–2.60s: three restrained ink planes lift away while the existing hero image is revealed and its headline/support enter horizontally. Text is never given an initial opacity-zero state.

The normal completion callback is 2600ms, with an independent 2800ms guard installed before opening. Actual timings are reported from browser marks and recordings. Slow-motion review clips are labelled 0.5× excerpts; they do not change the website's normal duration.

CSS drives the outline/curtain sequence from the first-party bootstrap, so it can run without waiting for React/GSAP hydration. Existing GSAP coordinates the hero entrance after the reveal event and cleans up the listener/tween on preference or route changes. This keeps the first-entry controller small and independent of downloaded application chunks. There is no loader percentage, spinner, loading caption, sound, particles or resource-completion gate.

## Session, fallback and accessibility

A native closed-by-default dialog is server-rendered before the page shell. A small first-party inline bootstrap checks `sessionStorage`, reduced-motion preference and native dialog support before opening it. It sets `ruba:intro:seen = 1` before playback, so refresh, interruption, internal navigation and language switching do not replay. Separate independent tab sessions can play their own first entry. No persistent cross-session localStorage, cookie identifier or personal information is created.

The native modal makes the rest of the document inert. Skip is focused and Tab/Shift+Tab remain within the active introduction. Skip, Escape, preference changes, page hiding, page navigation and normal completion all use an idempotent cleanup path. Focus returns to actual main content when appropriate. The guard remains independent of hydration. Unavailable storage/native support/reduced motion bypass the introduction; disabled JavaScript leaves the server-rendered dialog closed and the full page readable. Slow hero requests cannot lengthen the fixed experience.

The first browsing check found wheel scrolling could move the page behind the native modal. Active-state root scroll containment and stable scrollbar spacing correct this without structural layout shifts. A separate live reduced-motion check found a residual 18px hero-text transform when the reveal was interrupted. The reveal now checks preference and reverts its tween on cleanup; a dedicated assertion covers it.

The server-rendered page, fonts, hero and other normal resources load immediately. Essential content is not moved into the introduction or withheld from HTML. Only controlled bootstrap/native-dialog attributes use hydration-warning suppression; browser tests still check real hydration errors. Indexing protections remain unchanged. Any future strict production CSP must authorize the first-party bootstrap with an appropriate hash/nonce; a CSP rollout is outside this phase.

The draft privacy page now accurately describes the functional tab-session flag. Earlier naming, translation, team, image-rights and final legal-policy approval requirements remain; no new claims or production integrations are introduced.
