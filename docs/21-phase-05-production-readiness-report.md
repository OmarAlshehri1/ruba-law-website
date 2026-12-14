# Phase 05 — production-readiness assessment

14 December 2026 · local-only release candidate

## Assessment

Engineering is prepared for a separately authorized staging/deployment and final launch review. **Immediate production cutover is blocked** by incomplete legacy URL/export reconciliation and unresolved client identity/address/team/service/translation/legal-policy/image-rights approvals. See docs/18 and docs/20. No push, deployment, WordPress/DNS/Google changes, analytics installation or production indexing activation occurred.

## Confirmed implementation

- 28 localized pages receive unique natural titles/descriptions, production self-canonicals, reciprocal Arabic/English/Saudi-region/x-default alternates, OG/Twitter metadata and an original-symbol social image. Approved visual composition, exact hero derivatives, Almarai, standalone R and 2.6s intro are preserved.
- Four content-verified legacy page URLs; four additional Semrush-discovered historical candidates/variants require export verification. Three equivalent 308 trailing-slash redirects, plus one www/non-www normalization policy. Combined host/slash normalization is one hop with query retention. Zero speculative legacy content-move mappings. Full WordPress indexability, historic media/feed URLs and backlinks require exports.
- Fail-closed environment gate across metadata/HTTP headers/robots/sitemap. Current robots disallows all and sitemap is empty. Future approved generation tests cover 24 non-legal or 28 fully approved URLs; no fabricated lastmod. Internal A/B routes are production-disabled.
- WebSite/WebPage/BreadcrumbList/Service JSON-LD uses stable identifiers, escaped serialization and nonce authorization. Organization/LegalService/ContactPoint/Person remain withheld until facts are approved. No fabricated reviews, credentials, hours, branches or social profiles.
- Enforcing nonce script CSP, capability restrictions, anti-framing, nosniff, referrer policy, production-only HSTS and private/no-store nonce-bearing HTML. Explicit inline-style exception supports the approved GSAP motion. Pages now render on demand for request nonces; resources remain server-rendered and load immediately.
- Real Arabic 700 preloading, existing 400 preload, responsive AVIF/WebP, reserved dimensions and lazy firm imagery. Unused historical font/concept assets removed from public; shipping dependencies remain pinned, no runtime integration added. Node 24.x / npm ci / Vercel configuration prepared.

## Actual validation

- Production build and separate fresh `npm ci` / Vercel-production-mode build passed on Node 24.24.0. TypeScript and ESLint passed; 38 unit/component checks passed.
- Full browser suite: 294 passed, 2 skipped across desktop/touch-mobile Chromium, Firefox and WebKit. The two existing skips concern Layout Instability API availability in Firefox/WebKit; font/geometry/a11y/interaction tests still run. First-entry, language/session navigation, storage/no-JS/slow-resource/interruption/focus/watchdog behaviour remain covered.
- All 28 actual localized pages crawled: 28 unique titles/descriptions and canonical pairs, 94 unique internal links/anchors, 20 observed runtime resource URLs checked successfully, zero orphan pages, broken links, metadata/hreflang/graph issues or browser/CSP errors. Additional captures cover every page at 390/768/1440px and were visually inspected. The offline index passes all 84 screenshot selections and its local file links with no browser errors.
- Eight HTTP redirect/target cases passed, including three known legacy slash forms and combined www/slash/query handling. A negative host case verifies the exact canonical-host match.
- Clean production-mode checks passed all nine cases: both homepages protected; four internal comparisons actual 404 despite their opt-in; robots disallow-all; valid empty sitemap; genuine unknown-route 404. HSTS emitted for that build; HTTPS certificates and public hosting remain untested.
- Shipping dependency audit: zero reported vulnerabilities. Limited pattern scan found no credential patterns in Git history/current source; this is not an exhaustive secret detection guarantee.
- Axe WCAG A/AA checks cover 26 localized internal pages and both actual homepages in the browser projects. Keyboard/touch/focus/reduced-motion/no-JS/reflow are exercised. Native VoiceOver/NVDA, real devices and a complete WCAG conformance certification remain human validation tasks.

The first regression run caught a relative redirect response rejected by Next and an overly late short-stroke sample in Firefox. Those were corrected; combined normalization was then checked for loops using native URLs. The final suite and focused exact-host checks pass. Logs distinguish earlier/interrupted runs from final evidence.

## Performance

48 matched cold-cache samples total (24 before, 24 after): Chrome localhost production build, 4× CPU slowdown, 1.6Mbps down / 750Kbps up and 150ms configured latency; three runs per locale/viewport/session mode. No concurrent browser automation during measurement; host background activity uncontrolled. These are lab observations, not field data.

| Locale / viewport / session | Before LCP median | After LCP median | After CLS median |
|---|---:|---:|---:|
| AR / 390 / first-entry | 1516ms | 1876ms | 0.000017 |
| AR / 390 / returning | 1528ms | 1860ms | 0.000017 |
| AR / 1440 / first-entry | 1928ms | 2296ms | 0.000146 |
| AR / 1440 / returning | 1936ms | 2264ms | 0.000146 |
| EN / 390 / first-entry | 1376ms | 1860ms | 0.001457 |
| EN / 390 / returning | 1376ms | 1848ms | 0.001457 |
| EN / 1440 / first-entry | 1616ms | 2232ms | 0.001119 |
| EN / 1440 / returning | 1608ms | 2220ms | 0.001119 |

After-build playback lasted 2658–2673ms under throttling. Hero requests started before the intro mark in all first-entry samples. The deliberate visual hold remains: reveal starts around 2.0 seconds and fully releases around 2.6 seconds after the sequence starts. Browser LCP may observe underlying content and does not fully describe that perceived hold. Returning-session comparisons use an injected seen marker and equally cold caches to isolate playback, not a claim of warm-cache field performance.

Observed menu/Escape/service-activation Event Timing samples had a maximum duration of 96ms. This is a small lab interaction set, with entries below 16ms omitted; it is **not field INP**. LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 remain field p75 targets, not guarantees.

Lighthouse 13.8.0: one actual run for each language/device/playback combination (eight total), default simulated mobile settings; documented desktop override. Cold fresh browsers; no parallel browser automation.

| Locale / device / session | Performance | Accessibility | Best practices | SEO | LCP | TBT |
|---|---:|---:|---:|---:|---:|---:|
| AR / mobile / first-entry | 96 | 100 | 100 | 63 | 2786ms | 24ms |
| AR / mobile / returning | 96 | 100 | 100 | 69 | 2784ms | 27ms |
| AR / desktop / first-entry | 100 | 100 | 100 | 63 | 808ms | 0ms |
| AR / desktop / returning | 100 | 100 | 100 | 69 | 279ms | 0ms |
| EN / mobile / first-entry | 96 | 100 | 100 | 63 | 2715ms | 36ms |
| EN / mobile / returning | 99 | 100 | 100 | 69 | 2268ms | 50ms |
| EN / desktop / first-entry | 100 | 100 | 100 | 63 | 704ms | 0ms |
| EN / desktop / returning | 100 | 100 | 100 | 69 | 248ms | 0ms |

Lighthouse mobile first-entry LCP around 2.7–2.8s exceeds the 2.5s target under its simulated profile, despite 96 performance scores. The local applied-throttling medians pass that target; the profiles are different and should not be conflated. No field p75 data exists for this build. Recheck on actual Vercel/CDN/region and physical devices before launch, and monitor field results afterwards.

SEO scores 63–69 are intentionally penalized by metadata/header/robots indexing blocks. Those protections are not removed to improve a preview score. First-entry modality can also change which audits are applicable; site-wide post-intro Axe/crawl evidence is separate. Full HTML/JSON reports, audit details and settings are packaged. Performance differences between builds are small lab observations; no causal speedup, ranking or production-score guarantee is asserted.


## Research, content and account requirements

Semrush Saudi report returned six Arabic keyword estimates from 11 requested terms; missing English data is not described as zero demand. All 28 page topics are mapped; no difficulty/ranking claims. Public competitor research informs familiar terminology only. Address inconsistency between the old site and a third-party listing is explicitly unresolved; phone matches but ownership/current details still need confirmation.

WordPress full export, SEO/sitemap/redirect export and existing Search Console landing-page/link/indexing exports are required. Firm/counsel must approve registered bilingual identity, precise address, current team/service scope/translations, privacy/terms/data flows, imagery rights and intake contact details. Existing Search Console/GBP ownership and authoritative DNS/mail zone/configuration must be supplied through secure owner channels. Do not create replacement Google properties/listings or assume visual approval covers these facts.

Mail-specific blocker: current public MX uses mail.ruba-law.com; SPF includes `a` and `mx`, so changing web DNS can change authorization semantics even if the TXT string remains. Obtain mail-admin approval and a full zone inventory including DKIM selectors. Public read-only discovery is not a zone backup. No email messages were sent.

## Review package and preview

ZIP: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-05-production-readiness.zip`

Offline HTML: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-05-production-readiness/index.html`

Arabic http://127.0.0.1:3000/ · English http://127.0.0.1:3000/en

Package includes technical/legacy audit, inventory and redirect CSVs, keyword mapping, metadata/hreflang/graph/crawl evidence, actual performance/Lighthouse reports, security/a11y/test results, client register, Vercel/DNS/GSC checklists, launch/rollback runbook and remaining blockers. Per-file hashes and ZIP integrity are verified. Large artifacts and isolated clean-install files remain outside production Git.

Local Git milestones and clean status are recorded in the package evidence. The final local preview uses disabled indexing and disabled internal comparisons; sensitive source/environment/Git-file probes return 404 without disclosing response values. Remote CI, real Vercel/CDN/TLS, Search Console, GBP, full assistive-technology certification and field Core Web Vitals remain unperformed/account-dependent. Lab success does not guarantee rankings, rich results or production field performance.
