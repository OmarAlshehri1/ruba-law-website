# Prototype asset provenance

The source directory `/Users/omaralshehri/All/Velonweb Websites/Ruba-law.com` remains untouched.

- `brand/ruba-monogram.png`: supplied `شركة ربى الازوري للمحاماة.PNG`, downscaled to 512×512. Official mark preserved; CSS crops its surrounding transparent space without altering its geometry. Original vector artwork still required for final production.
- `concepts/architectural-visualization.webp`: supplied `IMG_6875.jpg`, resized to 1200px and encoded as WebP (~60 KB). Client-provided concept imagery, unverified as photography and apparently rendered. Hero B explicitly captions it as a provisional architectural visualization, not the actual office. No other office, handshake, AI-library image, portrait or client logo is used.
- `fonts/`: unmodified Google Fonts WOFF2 subsets, IBM Plex Sans Arabic and Source Serif 4, licensed under the accompanying SIL OFL files. Exact original URLs, weights and subsets in `fonts/sources.json`. Only the necessary Latin/Arabic scripts are served, with unicode ranges. No font calls to Google at runtime.

No reference website image, logo, font or proprietary code is included. The column motif is an original line composition inspired by the supplied monogram; it is decorative and never replaces the official mark. Copy and English translations remain unapproved; details are in `docs/08-phase-01-engineering-design-report.md`.
