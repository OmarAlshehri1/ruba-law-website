# 06 — Engineering roadmap

Verified 13 December 2026. This is a proposal and dependency compatibility review, not a tested application. Nothing was scaffolded or installed. Recheck security advisories, stable releases and deployment runtime at implementation kickoff; freeze exact versions in a lockfile only then.

## Stack and compatibility

| Package | Registry latest observed | Recommendation / rationale |
| --- | --- | --- |
| `next` | unavailable | Use App Router 16.5.1; server-render static editorial pages. React 19 satisfies declared peer range. |
| `react` | unavailable | Use 19.3.1 with identical react-dom version. |
| `react-dom` | unavailable | Use 19.3.1; declared react peer ^19.3.1. |
| `typescript` | unavailable | Do not adopt latest 7.0.2: eslint-config-next 16.5.1 and TS parser require <6.1.0. Proposed stable 6.0.3 was directly verified. |
| `tailwindcss` | unavailable | 4.3.5 if adopted, with matching @tailwindcss/postcss. Bespoke CSS modules for editorial/motion layouts; no component-kit aesthetic. |
| `gsap` | unavailable | 3.15.1 is preferred for Direction A, with ScrollTrigger only where needed; scoped imports and cleanup. |
| `motion` | unavailable | 15.0.2 is an alternative for B/C declarative interactions. React 19 is in peer range. Do not ship both by default. |
| `@playwright/test` | unavailable | 1.66.0 for Chromium, Firefox and WebKit integration/visual testing in implementation. Node >=20. |
| `eslint` | unavailable | 10.17.0 with eslint-config-next 16.5.1 and flat configuration; config accepts ESLint >=9, parser accepts 10. |
| `vitest` | unavailable | 5.1.2 for locale mapping/validation unit tests; Vite 8.4.2 fits its declared range. |
| `@testing-library/react` | unavailable | 16.3.3 with matching React types, @testing-library/dom and a compatible DOM environment; useful interaction tests only. |
| `next-intl` | unavailable | 4.17.2 supports Next 16/React 19 per declared peers; localized content/messages and route mapping. |
| `@types/react` | unavailable | 19.3.3 with matching react-dom types; check exact peers at install. |
| `@types/node` | unavailable | 26.6.12 is latest, but use runtime-matching 24.x types if choosing Node 24. |

Additional registry checks: `eslint-config-next` 16.5.1 requires TypeScript `>=4.8.4 <6.1.0`; `@typescript-eslint/parser` 8.75.0 has the same TS range. TypeScript 6.0.3 is a compatible verified candidate, not a claim that every 6.x release was enumerated. `@tailwindcss/postcss` 4.3.5 and Vite 8.4.2 were checked. Full direct registry URLs, peer ranges and engines are retained in the external evidence package. These are metadata checks; a clean install/build/CI run remains necessary after phase approval.

Official references: [Next installation](https://nextjs.org/docs/app/getting-started/installation), [TypeScript documentation](https://www.typescriptlang.org/docs/), [ESLint setup](https://eslint.org/docs/latest/use/getting-started), [Vitest guide](https://vitest.dev/guide/), [Playwright](https://playwright.dev/docs/intro), [Tailwind compatibility](https://tailwindcss.com/docs/compatibility). Registry evidence is at `https://registry.npmjs.org/<package>/latest`, with TypeScript candidate at `https://registry.npmjs.org/typescript/6.0.3`.

Use project/CI Node 24 LTS as conservative baseline, subject to current Vercel runtime availability; consider Node 26 LTS once hosting and all tooling support is confirmed. Existing Node 25 stays untouched. [Node's release table](https://nodejs.org/en/about/previous-releases) lists Node 25 as EOL. Next's documented minimum is 20.9; minimum compatibility alone does not determine a sensible production runtime.

## Rendering, content and bilingual model

Use App Router with locale-aware routing: unprefixed Arabic, `/en` English. Internally shared `[locale]` layouts can rewrite through an explicit locale map; public path and internal filesystem need not be identical. Server Components by default. Store approved page/service/team content as typed structured records with stable IDs, bilingual fields, provenance and approval state. No live WordPress runtime dependency. Local versioned content is adequate initially; assess a CMS only if client editors need it. Draft-only records must never leak into published sitemaps or pages.

Client islands: accessible menu, language switch enhancements, service motion and contact interaction. Render essential text and links server-side first. Use CSS logical properties and content-driven breakpoints; Arabic line height and shaping need separate design review. Avoid character-splitting Arabic. Language switching, metadata and redirects share a single route registry.

Optimized responsive `next/image` with explicit sizes, width/height and art-directed mobile crops. Reserve image layout space; prioritize only the LCP image. AVIF/WebP where appropriate; do not ship 50 MB PNGs. Obtain real photography before selecting production hero media. Self-host only licensed WOFF2 subsets with retained license notices; preload one critical Arabic face, use font-display swap and tuned fallbacks. The review package includes OFL specimens, not proprietary Leome fonts.

## Motion decision and licensing

[GSAP standard license](https://gsap.com/community/standard-license/) permits ordinary commercial website use without a usage fee and restricts competing visual animation-building products. It is a custom license, not MIT. Ruba's website is an ordinary website use case. Retain applicable notices and recheck terms with the chosen release. [Motion documentation](https://motion.dev/docs/react) and registry metadata identify the free core as MIT; paid Motion+ products are separate and not proposed.

Direction A benefits from a single coordinated GSAP timeline and scroll observation; B can use CSS alone; C may use CSS or a small Motion island. Do not import animation across the entire server-rendered tree. Use transforms/opacity, cleanup on route changes, breakpoints and reduced-motion media queries. Avoid mandatory preloaders, scroll hijacking, WebGL, 3D logo, smooth-scroll libraries, auto-playing heavy video and large parallax ranges. A single optional geometric accent may move; text should already be readable. Test focus and touch independently of hover.

## Forms, security and privacy

Confirm a receiving mailbox and client-approved processing notice. Proposed server-side form endpoint with schema validation, request limits, honeypot/rate limiting and appropriate origin checks; escalation challenge only when needed. Minimize data: name, contact method, brief inquiry. Do not request confidential files or detailed case evidence in the marketing form. Translate required/optional labels and error summaries, associate errors with fields and focus the summary on failure. Avoid logging message bodies. Document retention, provider/location, consent and delivery retries with client/counsel; do not invent legal notices. WhatsApp opens an approved number with a plain expectation-setting label. Email/API keys stay server-only. Apply CSP and image source allowlists after integration inventory; no unnecessary trackers.

## Performance and accessibility acceptance targets

These are proposed budgets, not measured results: field p75 LCP <=2.5s, INP <=200ms, CLS <=0.1; initial mobile image budget approximately 250 KB for the hero; initial total compressed JS target <=170 KB where practical, and measure the actual production build before accepting. No universal bundle-size guarantee is made. WCAG 2.2 AA target: semantic landmarks, one meaningful page heading, keyboard menu/focus return, 4.5:1 normal text contrast, 3:1 large text/UI, visible focus, approximately 44px touch targets, zoom/reflow, reduced motion, accessible error/status announcements. Contrast must be checked against actual gold variants; gold is chiefly an accent.

## Delivery phases and gates

1. **Phase 01 — approval and design specification.** Choose a direction; confirm identity/roster/service taxonomy; obtain vector logo, authentic photo evidence and bilingual copy. Produce desktop/mobile art direction, typography proof, key internal page designs and a focused motion prototype. No production homepage is built in Phase 00.
2. **Phase 02 — foundation.** On authorization, scaffold the verified stack, pin runtime/dependencies, implement locale routes/content schema/tokens, ESLint and CI. Establish image/font pipelines and baseline tests.
3. **Phase 03 — implementation.** Build approved home, firm, team, service index/details and contact/privacy/terms; isolate motion and verify Arabic/English touch/keyboard behavior. Integrate approved form delivery in staging.
4. **Phase 04 — migration and QA.** Complete old URL inventory; implement redirects only for confirmed changes. Run build, lint, strict typecheck; unit tests for locale/redirect logic and validation; component tests for menu/form errors; Playwright flows in both locales, 390/834/1440 widths, WebKit/Firefox/Chromium, reduced motion, slow network and no-JS content. Use automated accessibility scans plus manual keyboard and Arabic reading review. Verify sitemap/canonical/hreflang and real form delivery in an authorized environment.
5. **Phase 05 — authorized launch.** Review concrete staging build, content approvals, crawl results, DNS/hosting plan, backups and rollback. Configure Vercel and GitHub Actions with least-privilege secrets, separate preview/production settings and explicit release approval. No production deployment or push is authorized by this Phase 00 brief.

GitHub Actions proposal: npm ci using a committed lockfile, ESLint, typecheck, unit/component checks, production build and a small Playwright smoke matrix. Broader visual/browser tests can run on review/release jobs. Artifact retention should avoid inquiries or private client material. Do not add tests that merely mirror static markup; test failure-prone user behavior and migration rules.
