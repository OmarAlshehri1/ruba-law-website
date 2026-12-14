# Phase 03 — complete website review

14 December 2026. Typography redesign and complete bilingual website ready for final visual approval. Local only.

## Preview and package

- Arabic homepage: http://127.0.0.1:3000/
- English homepage: http://127.0.0.1:3000/en
- Firm: http://127.0.0.1:3000/the-firm · http://127.0.0.1:3000/en/the-firm
- Team: http://127.0.0.1:3000/about · http://127.0.0.1:3000/en/about
- Services: http://127.0.0.1:3000/practice-area · http://127.0.0.1:3000/en/practice-area
- Contact: http://127.0.0.1:3000/contact · http://127.0.0.1:3000/en/contact
- Privacy: http://127.0.0.1:3000/privacy · http://127.0.0.1:3000/en/privacy
- Terms: http://127.0.0.1:3000/terms · http://127.0.0.1:3000/en/terms
- Seven service detail pairs are listed in docs/13, with direct links from the practice index and homepage.
- Offline review index: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-03-complete-website-review/index.html`
- ZIP: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-03-complete-website-review.zip`

Implementation milestone: `fe51f2e` — Refine corporate Arabic typography and complete bilingual internal pages. A separate local review-tooling/report commit follows; final exact commits and clean status are captured in the package's Git evidence.

## Arabic typography decision

Actual computed CSS was inspected on the Arabic Aramco and SABIC sites. Aramco declares ManifaPro3 and Haradh; SABIC declares its custom SABIC body/headline families. No DIN/Frutiger identity was guessed, and reference font files were not copied. Aramco required live HTTP/1.1 resource delivery into the browser after direct Chromium protocol failures; images/media were blocked in that fallback. Its screenshots are explicitly labelled text/style audits.

DIN Next Arabic and Frutiger Arabic require commercial webfont entitlements not supplied for this project. Noto Sans Arabic and Tajawal were evaluated under verified upstream OFL licences. The old Plex treatment, a reduced-hierarchy Plex control, Noto and real-weight Tajawal were rendered on identical existing Ruba homepage content at 1440px and 390px. Hero/about/services screenshots and computed measurements were inspected before selecting Noto.

Noto Sans Arabic 400/500/600 now serves Arabic throughout the website. The homepage hero is materially smaller than before, medium/semibold hierarchy is consistent, paragraphs are larger and more comfortable, artificial tracking is absent, and unnecessary diacritics were removed from existing editorial copy. Supporting copy is generally 18px desktop / 16px mobile with 1.85–1.9 leading. English Source Serif 4 and official supplied logo artwork are preserved.

Selected WOFF2 derivatives total 168,740 bytes across three weights, with full OFL notice and source/output hashes in `public/fonts/noto-sans-arabic/`. Fonts are local, swap, with regular Arabic preload and a modest one-hour freshness header. No Google Fonts runtime request or new runtime dependency. See docs/12 for exact reference sizes, methodology, rights and tradeoffs.

## Completed pages and design

There are 28 main page URLs: 14 page identities in Arabic and English, comprising the homepage and 26 internal pages. Four historical hero-comparison routes also remain available internally.

- Firm: editorial introduction, lazy responsive client image with provenance caption, three approach statements and a meaningful team link.
- Our People: three published names, lawyer roles and short biographies in a typography-led roster. No fictional photographs or unverified credential statistics.
- Practice index: seven asymmetric entries with always-visible titles/summaries, jump navigation and full detail links.
- Seven detail pages: published practice scopes, carefully scoped explanatory copy, initial document checklists, contact and related-service navigation. Three related compositions provide a numbered editorial column, a reversed dark sidebar, or horizontal scope statements with a dark preparation section. Explanatory copy/checklists remain proposals for legal approval.
- Contact: published phone, WhatsApp, address and office hours, plus concise meeting/intake guidance. No fake form, booking confirmation or backend.
- Privacy and terms: complete reviewable draft pages with a clear approval banner, local navigation and readable editorial document layout. They describe actual preview behaviour and explicitly leave unapproved controller, retention, hosting, liability and jurisdiction details unresolved rather than inventing them.
- Localized not-found pages and client error recovery controls with retry/home actions.

The full-bleed Hero B, exact IMG_6865.PNG, neutral 35% overlay, cinematic motion and identity are maintained. Main navigation/footer now use real page destinations, active states and equivalent-page language links. The old temporary firm redirect has been removed. Existing `/about/`, `/practice-area/` and `/contact/` remain reachable via the consistent one-hop slash normalization.

The motion language remains geometric: scoped GSAP image motion on the approved hero, architectural page-boundary planes, editorial rule expansion, service planes, and a geometric native-dialog menu reveal. Internal content is server-rendered and never gated by hover or animation. No repetitive opacity-reveal system, scroll hijacking or new third-party motion dependency was introduced. Reduced motion restores static geometry and functional controls.

## Actual visual review and two refinements

### Typography and composition pass

Candidate typography screenshots used identical homepage wording to separate the font/hierarchy decision from later copy cleanup. The selected implementation was then inspected at 1440, 768, 390 and 360px before internal-page development.

The first complete-page pass captured all 28 main URLs at 1440px and 390px: 56 cases. Actual screenshots revealed repetitive service-detail structure and duplicated service-index scope lists. Details were reworked into three distinct editorial arrangements; the index was shortened while keeping every essential title and summary visible. Arabic hierarchy, mobile name wrapping and paragraph sizing were checked. The firm image was refined to lazy responsive AVIF selection rather than a single desktop WebP source.

Evidence: `typography/`, `refinements/composition/`, final `screenshots/`, and copied Phase 02 full Arabic homepage screenshots.

### Browsing and interaction pass

Actual desktop/mobile recordings in both languages covered menu navigation, firm, practice index, three detail structures, team, contact, legal documents, jump/TOC anchors, reverse scrolling, desktop resize and equivalent-page language switching. Timed recording frames and actual anchor screenshots were inspected.

Anchor targets initially had redundant header spacing from combined scroll padding and margin; their extra margin was reduced. The firm dark-panel section number failed contrast testing and was changed to readable gold. Matching dark preparation labels use the same contrast treatment. Responsive navigation testing uses the visible mobile menu, rather than attempting to click hidden desktop links. The menu icon uses current foreground colour on both the cinematic and solid headers.

Repeated WebKit load stalls coincided with font 304 revalidation in the first run. A one-hour font freshness policy avoids needless repeated revalidation and the observed stalls did not recur in the full final suite, including no-JavaScript navigation. This is an observed local result, not a universal browser-bug diagnosis. Public release should use versioned asset URLs before long immutable caching.

Evidence: earlier `refinements/browsing/`, four final real-speed `recordings/`, menu/anchor captures, first-run log and final machine-readable results.

### Final inspection

Every main Arabic and English page was captured at 390, 768 and 1440px: 84 full-page cases, with additional homepage hero views. All report status 200, correct document direction, no overflow, no clipped headings and no browser errors. Actual desktop, tablet and mobile sheets and selected full-resolution captures were inspected. Additional Firefox/WebKit captures of Arabic home/team and English service layouts and localized 404 desktop/mobile states were also inspected. All internal pages received a 360px browser geometry check in all four projects.

Recordings and screenshots are real browser output. This does not claim physical-device, screen-reader or comprehensive manual accessibility testing.

## Engineering results

| Check | Actual result |
|---|---|
| Production build | Passed; 26 internal routes plus both homepages and historical comparisons generated |
| Strict TypeScript | Passed |
| ESLint | Passed |
| Unit/component | 28 passed across 4 files, including stable routes and localized error recovery |
| Browser suite | 198 passed, 0 failed; 2 explicitly skipped unsupported Layout Instability API cases |
| Engines | Chrome desktop and emulated touch mobile, Playwright Firefox, Playwright WebKit |
| Routing/localization | Every internal page in both languages, equivalent-page switching, active navigation, canonicals/hreflang/x-default, noindex, real localized 404s |
| Responsive | Existing eight-width homepage/comparison matrix; all internal pages at 360px in every project; 390/768/1440 full-page capture matrix |
| Accessibility | axe WCAG A/AA, 2.1 AA and 2.2 AA checks passed on all internal pages in both languages and existing hero variants; menu focus/Escape/return and keyboard/touch service controls passed |
| Font/stability/lifecycle | Actual local Noto loading, heading-fit checks, Chromium initial-shift budget, live reduced-motion changes, no-JavaScript reading, no browser/GSAP errors, cleanup across navigation |
| Links | 28 main-page crawl: no broken destinations or missing local anchors; external contact links recorded but not followed |
| Legacy paths | Checked 308 normalization from `/about/`, `/practice-area/`, `/contact/` and English team variant to slashless equivalents |
| Security | npm audit: zero known vulnerabilities; no new dependencies or external tracking |
| Offline index | 84 page/locale/width selections loaded, all 8 video files passed metadata/duration and playback checks |
| Whitespace | Git diff check passed |

Firefox and WebKit do not expose the Layout Instability API used by the two metric-only tests. They are explicitly skipped, not reported as zero CLS; equivalent geometry, typography, routing and interaction checks still run. Remote CI was prepared for all three engines and the Phase 03 output path but has not been executed because nothing was pushed.

## Representative font/layout performance

Chrome, local production server, new context per run, cache disabled, 4× CPU slowdown, configured 1.6 Mbps down / 750 Kbps up and 150ms latency. Three runs per case, 18 runs total. No concurrent browser automation; ordinary host activity is not controlled. Full samples, loaded font families/weights and resource measurements are in `evidence/performance.json`.

| Case | Median LCP | Median FCP | Initial observed CLS |
|---|---:|---:|---:|
| Arabic home, 390px | 1.820s | 0.856s | 0.00614 |
| Arabic home, 1440px | 2.296s | 0.864s | 0.00203 |
| English home, 390px | 1.796s | 0.820s | 0.00152 |
| English home, 1440px | 2.132s | 0.820s | 0.00114 |
| Arabic contracts, 390px | 0.844s | 0.844s | 0.00629 |
| English firm, 1440px | 2.176s | 0.804s | 0.00070 |

Homepage median transfer ranges from 400,296 to 589,649 bytes. Encoded JavaScript resources are about 201KB per measured case. TTFB near 151ms includes the configured artificial 150ms latency. The new Arabic font/hierarchy slightly increases observed initial transfer and layout shift relative to Phase 02, while remaining comfortably within the existing 0.1 initial-shift budget; this is a deliberate readability tradeoff, not a fabricated performance improvement.

These are local lab observations, not Lighthouse scores, field Core Web Vitals, real-device INP or production CDN performance.

## Approval and production requirements

The implementation is complete for this phase and stops for final visual approval. Official bilingual legal naming, translations/editorial text, current team/credentials, exact contact details, image rights/authenticity, and legal/privacy wording require owner/counsel confirmation. No unverified clients, testimonials, portraits, ratings, success statistics or new guarantees were added.

Legal pages are prominently labelled drafts; they do not establish an implemented privacy programme. Final data flows, controller details, hosting/logs, retention and request handling must be confirmed before publication. Full WordPress URL exports/redirect history, final indexable sitemap/schema/OG, public hosting/performance and any future form delivery require an authorized production phase. Preview indexing protection remains enabled.

The ZIP includes reference/rights evidence, actual font comparisons, before/after Arabic homepages, all 84 full-page captures, additional cross-engine captures, four final browsing videos, earlier refinement evidence, tests, crawl, performance, approval register and an offline selector-based review index. Large originals, proprietary reference font files and duplicate raw recordings are excluded. ZIP integrity and archived SHA-256 hashes are checked.

No push, deployment, WordPress modification, DNS change or production cutover was performed.
