# Phase 04 — final visual approval

14 December 2026 · Omar Alshehri / VelonWeb · local only

## Completed

Almarai is now the Arabic family across the 28 localized pages: official self-hosted 300/400/700/800 WOFF2, real 400 body and 700 headings, licence and hashes included. Headline, paragraph, menu and mobile spacing were refined for its actual metrics. English typography, approved layout, palette, exact client hero image and service interactions remain.

The header and menu use the original standalone R, with accessible brand naming and homepage navigation. The animation uses eight contours reconstructed from the supplied artwork rather than a typed glyph. Thresholded geometry validation: IoU 1.0, zero differing pixels at original crop resolution. Original gold finish resolves during the drawing.

The first-entry introduction draws, holds and opens into the requested page in 2.6 seconds. Skip/Escape, once-per-tab storage, language/internal navigation bypass, refresh, direct internal entry, reduced motion, slow resources, failed hydration, storage unavailability, no JavaScript, hidden-page interruption and an independent 2.8s watchdog are covered. HTML, fonts and hero resources start immediately. Preview noindex protection remains.

## Visual inspection and refinements

84 final full-page captures cover all 28 localized pages at 390, 768 and 1440px, with no detected horizontal overflow, clipped heading widths, browser exceptions or non-200 routes. Additional homepage, missing-page, Firefox/WebKit, header/menu and animation-stage screenshots are included. Before/after Arabic home, firm, practice and contact captures and an offline four-weight Almarai specimen are provided.

Actual recordings were inspected to refine thin architectural contours, the original finish, hold duration, curtain separation and headline continuity. Normal-speed Arabic/English desktop/mobile recordings, a direct internal-entry recording and labelled 0.5× drawing excerpts are included.

Two interaction findings were corrected: native dialog modality alone allowed background wheel movement, now contained with stable scrollbar spacing; a live reduced-motion interruption left a hero headline offset, now guarded and reverted on cleanup. A WebKit test gesture needed pointer relocation after closing the modal; the scrolling restoration assertion now retries real wheel input and passed five repeated checks.

## Validation

Production build, strict TypeScript, ESLint and 30 unit tests passed. Final browser suite: 270 passed, 2 skipped, zero unexpected failures across desktop/mobile Chromium, Firefox and WebKit. The two skips are existing Layout Instability API metric checks in engines that do not expose that API; other visual/overflow checks still run. Dedicated intro coverage comprises 18 scenarios per project, including the independent watchdog and wheel containment. Dependency audit: zero reported vulnerabilities. See external evidence logs and machine-readable reports for exact runs.

## Performance comparison

24 cold-cache local Chrome samples compare the same production build with first-entry playback and returning-session bypass: 4× CPU slowdown, 1.6 Mbps down / 750 Kbps up, 150ms configured latency, three runs per case and no concurrent browser automation. Host background activity is uncontrolled. These are lab observations, not Lighthouse scores or field Core Web Vitals.

| Locale / viewport | LCP with intro | LCP bypass | Difference |
|---|---:|---:|---:|
| AR / 390px | 1872ms | 1848ms | +24ms |
| AR / 1440px | 2372ms | 2368ms | +4ms |
| EN / 390px | 1856ms | 1844ms | +12ms |
| EN / 1440px | 2240ms | 2220ms | +20ms |

Measured playback duration was 2659–2668ms under throttling. Median CLS was unchanged between modes in each matched case: approximately 0.000017–0.001457. First-entry median FCP was 788–808ms; returning FCP 804–852ms. Differences of a few tens of milliseconds are within this small local sample's noise and should not be generalized.

Hero requests started approximately 437–458ms before the intro bootstrap mark, demonstrating that loading was not gated by playback. Browser LCP measurements can include underlying content before the modal reveals it. The deliberate perceived cost is the branded drawing/hold: curtains start around 2.0s and the page fully releases around 2.6s after the sequence begins. In this throttled run, full release occurred approximately 3300–3323ms after navigation began. Returning sessions have no deliberate hold. Raw samples, ranges, transfer sizes and loaded fonts are in `evidence/performance.json`.


## Review and local preview

ZIP: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-04-final-visual-review.zip`

Offline index: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-04-final-visual-review/index.html`

Arabic: http://127.0.0.1:3000/ · English: http://127.0.0.1:3000/en

Examples: http://127.0.0.1:3000/the-firm · http://127.0.0.1:3000/en/the-firm · http://127.0.0.1:3000/practice-area/contracts · http://127.0.0.1:3000/en/practice-area/contracts

Use a fresh independent tab session for the entrance; refresh, language switches and internal navigation intentionally bypass it. The offline index has all 84 page selections, before/after comparisons, specimens, logo validation, stage screenshots, playable videos, test reports and performance measurements. The offline index check passed all 84 page selections, all 24 animation-stage images, seven video metadata/playback checks and 76 local asset references, with zero browser errors. Archive integrity and per-file SHA-256 values are verified by the packaging script.

## Limitations and next approval

The original WordPress site returned HTTP 403 / a Cloudflare security challenge in a fresh browser session. Its original entrance could not be observed or timed; evidence is included. This implementation follows the supplied concept without claiming to reproduce inaccessible behaviour.

The geometry check validates the raster-derived silhouette at a stated alpha threshold, not independent brand authenticity or a client-issued vector master. Source photo authenticity/usage rights, official bilingual naming, translations, published team details and final legal policies still require owner/counsel approval as recorded in Phase 03. No new factual claims, form delivery, accounts or tracking were introduced. Any future strict CSP must authorize the first-party bootstrap by hash/nonce.

Ready for project-owner visual approval. No push, deployment, WordPress/DNS changes, production infrastructure work or final SEO migration performed.
