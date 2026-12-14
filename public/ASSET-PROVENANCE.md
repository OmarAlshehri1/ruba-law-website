# Prototype asset provenance

The source directory `/Users/omaralshehri/All/Velonweb Websites/Ruba-law.com` remains untouched.

- `brand/ruba-monogram.png`: supplied `شركة ربى الازوري للمحاماة.PNG`, downscaled to 512×512. Official mark preserved; CSS crops its surrounding transparent space without altering its geometry. Original vector artwork still required for final production.
- `concepts/cinematic-library/ruba-library-{width}.{avif,webp}`: exact user-selected `IMG_6865.PNG` (7288×4088). Derived with proportional resizing and encoding only, at widths 640, 960, 1440, 1920 and 2560; no crop, recoloring, generated content, overlays or gradients are baked into these files. AVIF quality 76 / 4:4:4 chroma and WebP quality 94. Source SHA-256 and exact output dimensions/sizes are in `concepts/cinematic-library/sources.json`. This is client-provided imagery; authenticity and real-office provenance remain unverified. Hero B keeps a neutral, visible provenance caption. The original PNG remains untouched outside Git.
- `concepts/architectural-visualization.webp`: older `IMG_6875.jpg` derivative retained as historical Phase 01 material, no longer used by Hero B.
- `fonts/`: unmodified Google Fonts WOFF2 subsets, IBM Plex Sans Arabic and Source Serif 4, licensed under the accompanying SIL OFL files. Exact original URLs, weights and subsets in `fonts/sources.json`. Only the necessary Latin/Arabic scripts are served, with unicode ranges. No font calls to Google at runtime.

No reference website image, logo, font or proprietary code is included. The column motif is an original line composition inspired by the supplied monogram; it is decorative and never replaces the official mark. Copy and English translations remain unapproved; details are in `docs/08-phase-01-engineering-design-report.md`.

## Phase 02 presentation

The same approved IMG_6865.PNG derivatives now fill the entire Hero B using `object-fit: cover`, cover-aware responsive `sizes` and deliberate desktop/tablet/mobile object positioning. A neutral 35% black CSS overlay supports text contrast. No image pixels were retouched, recoloured or generated. Viewport cropping necessarily excludes some peripheral details on narrow screens; the mobile crop prioritises the supplied R/column mark, scales and chair. Caption and approval register retain the unverified-authenticity distinction.

## Phase 03 presentation and typography

The firm page uses the same client-supplied scene as a lazy-loaded responsive AVIF/WebP editorial image with the existing unverified-authenticity caption. No additional office or employee image is invented. The official logo artwork is unchanged.

Arabic typography is now self-hosted Noto Sans Arabic 400/500/600, licensed under OFL 1.1. Its full notice, source URLs and derivative hashes are in `public/fonts/noto-sans-arabic/`. Aramco and SABIC proprietary font files are not copied into production assets or the review package. Existing Source Serif 4 English typography is retained.

## Phase 04: final type and standalone original R

Arabic now uses the owner-selected Almarai family, obtained from official Google Fonts sources and self-hosted as WOFF2. Available weights 300/400/700/800 and their full OFL 1.1 notice/source hashes are in `public/fonts/almarai/`; body uses 400 and headings primarily 700. Noto/Plex are no longer registered or requested by the site's Arabic stylesheet. English typography is unchanged.

`ruba-symbol.webp` is a lossless, scaled crop of the exact transparent client monogram `شركة ربى الازوري للمحاماة.PNG`; no typed R, recolouring or geometry redesign. Headers and the full-screen menu use this symbol independently, retaining accessible brand naming. The favicon uses the same supplied mark. See `public/brand/symbol-provenance.json` for source hash and derivative processing.

The introduction's eight component paths are traced from that original's alpha silhouette, including the internal counter. A half-pixel pixel-centre correction and 0.35px contour simplification reproduce the 700×636 thresholded source mask with IoU 1.0 and zero differing pixels at threshold 127 in the recorded validation. This is a source-derived animation trace, not a claim that the client supplied a vector master. Thin outline construction resolves to the original artwork's gold finish through the lossless image derivative. Existing photographic authenticity limitations remain unchanged.

## Phase 05 production cleanup

Unregistered historical Plex/Noto files and the unused architectural concept derivative were removed from public assets; Git history retains their original notices. Active Almarai/Source Serif assets and the approved cinematic derivatives are unchanged. `public/social/ruba-law.png` is a 1200×630 sharing card containing only the original supplied R symbol on the existing ink background; it makes no photography/location claim.
