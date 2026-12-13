# Phase 02 — complete cinematic homepage review

13 December 2026. Ready for owner visual approval. Local implementation only.

## Preview and deliverables

- Arabic: http://127.0.0.1:3000/
- English: http://127.0.0.1:3000/en
- Internal Hero A: http://127.0.0.1:3000/preview/a and http://127.0.0.1:3000/en/preview/a
- Review index: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-02-homepage-review/index.html`
- ZIP: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-02-homepage-review.zip`
- Implementation milestone: `43b197b` — Build complete bilingual homepage with full-bleed cinematic Hero B.
- A separate review-tooling/report commit follows this milestone; exact final commits and clean status are captured in the package's `evidence/git-log.txt` and `git-state.txt`.

## Implemented experience

Hero B remains the default in both languages. The exact supplied IMG_6865.PNG now covers the entire hero, with its original proportions preserved in the encoded assets and deliberate CSS cover cropping. The framed/split treatment, image brackets and headline mattes have been removed. A neutral 35% black overlay retains the image's warm wood, gold mark and leather detail. No generated replacement, retouching, colour filter or heavy gradient is used. The headline, supporting paragraph and consultation CTA sit directly over the image. A subtly tinted header becomes compact solid ivory after scrolling. Arabic and English headline treatments retain their own typography and direction.

The completed homepage contains:

1. Full-bleed cinematic hero and contact CTA.
2. Editorial firm introduction with architectural foundation lines. Its meaningful future firm-page URL temporarily redirects to the localized approach section.
3. Seven asymmetric service panels using recovered public service scopes. Every title and summary is rendered and visible without hover, clicks or JavaScript. Buttons change decorative geometry, never gate content.
4. Why Ruba: a typographic introduction, architectural column and three numbered professional approach statements. No invented awards, outcome guarantees or statistics.
5. Our People: three published names, lawyer roles and practice descriptions in a typography-led roster. No fabricated portraits or unverified licence/degree claims.
6. Contact: published phone, WhatsApp, address and office hours; no fake form or backend.
7. Compact footer: supplied monogram, navigation, phone, language switch, copyright and factual expandable preview privacy/use notes. Final legal policies remain pending approval.

Client/partner and testimonial sections are deliberately omitted because usable attribution, affiliations and reuse permissions are not established. No verified email or social destinations were available. See the itemized content approval register in `docs/10-phase-02-content-approval.md`.

## Creative and motion decisions

The captured Leome & Partners browsing footage was revisited as a timed frame sequence. Its rectangular relationships, large editorial anchors, geometric menu reveal and changing panel scale informed the refinement; its branding, source code and content were not copied.

Ruba's own motion connects the photographic hero to the editorial page: bounded 1.055× image scale and 2% vertical drift; coordinated horizontal headline/support entrances that never hide text; three stepped transition planes; scroll-linked foundation rules and editorial separators; and staggered rectangular planes inside the asymmetric service panels. The menu uses a geometric clip reveal. The new approach and team sections use line expansion rather than repeating content fades. No scroll hijacking or pinned reading sections.

GSAP matchMedia/context and native listener cleanups remain scoped. Font-ready refresh has an unmount guard. Reduced motion renders static geometry and keeps functional menu/service controls. Pointer motion remains only in the internal architectural Hero A; the full-bleed photographic hero has no pointer displacement.

Server Components contain the homepage copy. Only the header and motion wrapper are client components. No new dependencies, tracking, authentication or data stores. Self-hosted fonts and supplied logo remain unchanged. Localized homepage titles/descriptions and canonical/hreflang pairs were added while retaining noindex protection.

## Two actual refinement passes

### Composition

Actual Arabic/English screenshots at 390, 768 and 1440px exposed an inherited opaque supporting-text matte on narrow screens. It was removed so the image remains continuous behind the text. The tablet crop moved toward the supplied mark and scales; mobile team type was reduced slightly to improve name wrapping. Scroll cues were changed to ivory for contrast. A low stepped edge now connects the hero to the ivory introduction. The original 35% overlay was retained after visual review: it provides readable type without flattening the image.

Evidence: `comparisons/composition/`, final `screenshots/`, and historical Phase 01B hero frames in `comparisons/`. These are distinct captures, not mockups.

### Browsing experience

Real desktop/mobile recordings covered menu opening/closing, the entire page, panel activation by mouse/touch/keyboard, fast return to the hero, desktop resize and language switching. The earlier three-link menu omitted the new homepage sections. It now offers five destinations, with smaller type and short-height rules; all five fit a 360×640 viewport. Image selection was also corrected for tall cover crops: viewport width alone under-selected source pixels. The new cover-aware sizes select 1440px AVIF at the tested mobile/tablet widths and 1920px at the tested larger desktop widths, preserving detail. High-density browsers may select the available 2560px source.

Cross-browser tests exposed a Hero B entrance animation being invoked on the retained Hero A route; it is now guarded. WebKit's repeated navigation matrix initially stalled with speculative route prefetch. Unneeded brand prefetch was disabled and cross-root-layout language changes use explicit document links. The full matrix now passes in WebKit as well. Visual assertions were retained; the matrix has an explicit 90-second allowance for 32 document navigations (final WebKit matrix completed in about 11 seconds).

Evidence: earlier `comparisons/browsing/`, final `recordings/`, screenshots of menus and reverse scroll, and all browser-test results. Recordings were inspected through timed frames, including the actual menu and active service state. They retain real speed; focused header/service clips are extracts of the same recordings.

## Responsive review

Both languages were captured at 360, 390, 430, 768, 1024, 1280, 1440 and 1920px: 16 homepage cases, each with full-page and hero views. Individual about, services, approach, people and contact captures are supplied at 390 and 1440px, plus reduced-motion hero views. Additional Firefox/WebKit hero and three-engine footer screenshots were inspected.

Desktop preserves a broad image and asymmetric panels. Tablet has a deliberate image crop and reduced heading scale. Mobile uses a compact approximately 650px hero, a crop prioritizing the supplied mark/scales/chair, stacked editorial content, staggered touch-friendly panels and a two-column compact footer. Peripheral image details necessarily fall outside narrow crops. RTL/LTR uses locale-specific document direction and logical spacing. Phone numbers retain LTR presentation.

No overflow or browser errors were reported in the final screenshot and browsing matrices. The actual screenshots and recording frames were inspected; this is not a claim of physical-device or assistive-technology testing.

## Engineering validation

| Check | Actual result |
|---|---|
| Production Next.js build | Passed; all homepage/comparison routes generated |
| Strict TypeScript | Passed |
| ESLint | Passed |
| Unit/component tests | 11 passed across 2 files |
| Playwright browser tests | 74 passed, 0 failed; 2 explicitly skipped unsupported layout-shift API checks |
| Engines | Google Chrome desktop + emulated touch mobile, Playwright Firefox and WebKit |
| Viewport/routing checks | Eight widths × four comparison routes per project, default B in both locales, equivalent language navigation, reserved firm redirects, unknown variants, noindex/robots |
| Interaction/lifecycle | Native dialog focus trap/Escape/focus return, anchor close, touch and keyboard service toggles, short-screen menu, fast reverse scroll/resize, live reduced-motion preference, no-JavaScript content, no browser/GSAP errors |
| Accessibility | axe WCAG 2 A/AA, 2.1 AA and 2.2 AA checks passed in both languages and hero variants in all four browser projects |
| Stability | Initial Chromium layout-shift budget passed; panel content bounds unchanged during activation; no clipped headings/overflow in matrix |
| Dependency audit | 0 known vulnerabilities across all severities |
| Offline review index | 32 locale/width/view combinations loaded; all 16 video files passed metadata/duration checks, and focused clips played |
| Git diff whitespace | Passed |

Firefox/WebKit do not expose the Layout Instability API used here, so their two metric-only tests are explicitly skipped rather than reported as zero CLS. Their geometry, accessibility, routing, motion and interaction tests all run. CI configuration now installs Chrome/Firefox/WebKit and targets the Phase 02 evidence folder; remote CI has not been run because nothing was pushed.

## Representative measured performance

Production server on localhost, Chrome, new browser context and disabled HTTP cache for each run, 4× CPU slowdown, configured 1.6 Mbps download / 750 Kbps upload and 150ms network latency. Three runs per locale and viewport; no concurrent browser/test workloads. Host background activity is not controlled. Raw samples and min/median/max are in `evidence/performance.json`.

| Locale / viewport | Median LCP | Median FCP | Observed initial CLS | Median transferred bytes |
|---|---:|---:|---:|---:|
| Arabic / 390px | 1.748s | 0.788s | 0.00284 | 421,244 |
| Arabic / 1440px | 2.152s | 0.792s | 0.00132 | 461,033 |
| English / 390px | 1.788s | 0.752s | 0.00152 | 393,105 |
| English / 1440px | 2.084s | 0.748s | 0.00112 | 412,462 |

Encoded JavaScript resource bytes: 197,604 per tested case. Median TTFB approximately 151ms includes the configured 150ms artificial latency and does not represent production server performance. These are representative local lab observations, not Lighthouse scores, field Core Web Vitals, real-device INP or production CDN/network results. No benchmark scores have been invented.

## Review package and remaining approvals

The offline HTML index provides locale/width/full-page selectors, side-by-side Phase 01B/02 hero comparisons, refinement comparisons, section views, full browsing videos, focused navigation/service clips, test evidence and the approval register. Source originals and duplicate raw recordings are excluded; archived files carry SHA-256 hashes and ZIP integrity is verified.

Before any public release: confirm official bilingual legal naming, all copy/translations, current team roster and credentials, image rights/authenticity, vector logo, contact details and final legal notices. Optional portraits, partner marks, reviews and social/email destinations require usable verified assets and approval. The homepage is ready for visual review within those documented limits; final legal content and full internal pages are not implemented in this phase.

No push, deployment, WordPress change, DNS change or production infrastructure modification was performed. Stop here for project-owner approval.
