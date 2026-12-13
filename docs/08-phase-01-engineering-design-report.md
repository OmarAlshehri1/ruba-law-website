# Phase 01 — Engineering and design report

13 December 2026 · Omar Alshehri / VelonWeb · Direction A+ — Architectural Legal Editorial

## Outcome and scope

A running, bilingual, local design prototype with two distinct heroes, a compact accessible header/menu, introduction, seven visible service scopes, representative stepped section transition and temporary contact/footer. Direction A is approved only as an exploration foundation. This is neither a finished homepage nor a production launch. No internal pages, live form, analytics, deployment, DNS/WordPress changes or GitHub push were made.

Recommended hero: **A — Architectural Editorial**. It expresses the supplied R/column identity without relying on an unverified office scene. Its ivory field, interlocking typography, stepped planes and darker service sequence provide visual scale changes while retaining a legal-firm introduction and contact access. Hero B is a useful more immersive comparison, but its architectural visualization remains explicitly provisional and cannot represent the actual office.

## Exact local preview routes

Production-mode local server is bound to `127.0.0.1:3000`, not a public address.

| Page | Arabic | English |
| --- | --- | --- |
| Default prototype (A) | http://127.0.0.1:3000/ | http://127.0.0.1:3000/en |
| Hero A | http://127.0.0.1:3000/preview/a | http://127.0.0.1:3000/en/preview/a |
| Hero B | http://127.0.0.1:3000/preview/b | http://127.0.0.1:3000/en/preview/b |

The language switch retains the equivalent variant. Arabic has no language prefix; English uses `/en`. Separate root route groups set document `lang`/`dir` before JavaScript. Switching locale uses a full document navigation, an intentional Next.js multiple-root-layout tradeoff. No experiment selector is placed in site navigation. All routes receive robots noindex/nofollow metadata and X-Robots-Tag; `/robots.txt` disallows crawling. No production-domain canonical URLs or sitemap are published for experiments. Noindex is not authentication: the server stays local.

## Architecture and dependencies

App Router Server Components render content and section hierarchy. `Header` owns the native dialog, focus management and menu timeline; `MotionScene` scopes GSAP/ScrollTrigger geometry effects around server-rendered children. `src/content/site.ts` separates bilingual copy and stable service IDs; `src/lib/routes.ts` defines equivalent route mapping and the publicly retrieved contact number. CSS uses explicit reset/tokens/base/components/responsive layers. Custom CSS was chosen to control architectural compositions, logical spacing and locale-specific typography without a utility framework or component kit. No CMS, router plugin, smooth-scroll package or second motion library is needed for this prototype.

Exact pinned direct dependencies:

| Package | Version | Role |
| --- | --- | --- |
| `gsap` | 3.15.1 | Scoped geometry timelines/ScrollTrigger |
| `next` | 16.5.1 | App Router/server rendering |
| `react` | 19.3.1 | UI |
| `react-dom` | 19.3.1 | DOM/SSR and font preload |
| `@axe-core/playwright` | 4.14.1 | Automated accessibility checks |
| `@playwright/test` | 1.66.0 | Browser integration/visual capture |
| `@testing-library/dom` | 10.4.2 | DOM queries |
| `@testing-library/react` | 16.3.3 | Behavior-focused components |
| `@types/node` | 24.10.1 | Node 24 types |
| `@types/react` | 19.3.3 | React types |
| `@types/react-dom` | 19.3.0 | React DOM types |
| `eslint` | 10.17.0 | Static analysis |
| `jsdom` | 31.3.0 | Component DOM environment |
| `typescript` | 6.0.3 | Strict type checking |
| `vitest` | 5.1.2 | Unit/component runner |
| `@eslint/js` | 10.0.1 | Core ESLint rules |
| `@next/eslint-plugin-next` | 16.5.1 | Next core/web-vitals rules |
| `typescript-eslint` | 8.75.0 | Compatible TS parser/rules |
| `eslint-plugin-react-hooks` | 7.1.1 | Hooks and React lifecycle rules |

The project uses Node **24.24.0 LTS** in `.nvmrc`. A temporary runtime at `/tmp/ruba-phase01-runtime/node_modules/node/bin/node` was used locally; the existing global Node 25/npm configuration was unchanged. The lockfile records the actual install. Official docs and registry peers were checked before installation; `evidence/dependency-check.json` preserves the initial check.

TypeScript latest 7.0.2 is outside the selected `typescript-eslint` parser's declared `<6.1.0` range; **6.0.3** is the compatible stable candidate installed and validated. The initial Next bundled ESLint configuration brought import/a11y plugins with peers that excluded ESLint 10. Rather than forcing peers or retaining deprecated ESLint 9, the final flat configuration uses ESLint 10 with compatible Next, TypeScript and React Hooks plugins directly. No `--force` or `--legacy-peer-deps` is required by the final installation. Accessibility is exercised with axe and explicit browser tests. Development dependencies are not shipped as application runtime code.

References: [Next installation](https://nextjs.org/docs/app/getting-started/installation), [route groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups), [ESLint flat config](https://eslint.org/docs/latest/use/configure/configuration-files), [Playwright](https://playwright.dev/docs/intro). The installed Next.js documentation on layouts, route groups, fonts and response headers was also read. GitHub Actions workflow versions were checked against official release pages; the workflow is prepared locally and has not run remotely.

## Creative and typography decisions

Hero A is a layered two-dimensional architectural composition, not a new logo: the supplied mark remains intact on a dark foreground plane; a series of stepped gold/stone planes and ruled column lines establish depth. Headline and composition interlock across the grid rather than forming a conventional equal split. Both headline lines have deliberate ivory reading planes. On mobile, title → geometry → introduction becomes a compact ordered sequence. Hero B instead makes a stepped, masked architectural image the main visual field, with typographic matte surfaces and a visible provenance caption.

The supplied gold/black identity remains, balanced by ivory and stone surfaces. Ink `#171715`, ivory `#F4F0E7`, gold `#C2A15A`, stone `#E5DFD2`; readable brass was refined from `#80632B` to **`#735922`**. The original brass yielded 4.23:1 against stone for small text; the refined value yields approximately 4.97:1 (5.80:1 against ivory). Gold is mostly structural/accent; body text uses high-contrast ink/ivory combinations.

IBM Plex Sans Arabic and Source Serif 4 were tested with actual headlines, descriptions, navigation and service text in screenshots at all target widths. English uses a restrained serif with a selective italic second line; Arabic keeps connected shaping and a larger line-height, without mechanically imposing Latin display dimensions. Arabic mobile body text is 16–18px depending on context; headings are reduced from desktop and wrap by content. The first pass was revised for readable headline layering, mobile spacing and caption legibility rather than accepted unchanged. This is an initial pairing for visual approval, not final bilingual typesetting approval.

Nine WOFF2 script/weight subsets total 271,144 bytes on disk; the browser requests only matching scripts/weights. Only one critical locale face is preloaded, with font-display swap. All font requests are local. Unmodified font sources and SIL OFL notices are in `public/fonts`; no proprietary reference font is used. The official raster monogram was resized to 512px and rendered without lossy logo optimization. Vector artwork is still required. The single conceptual image is optimized to roughly 60 KB WebP at 1200px.

## Motion and interaction

Revisited the actual Phase 00 Leome recording through the Video Understanding skill/tool and a local filmstrip, including its scale/framing changes, sparse-to-dense service rhythm, final wordmark motion and menu opening. Leome's resting service details were hidden; Ruba's remain visible. Reference code, fonts, logo and imagery were not copied.

- **Hero A:** independent stepped planes enter in a short coordinated translation, then move at different rates with native scroll; a bounded pointer response adds about 16px/12px of movement on desktop fine pointers. The logo itself is not distorted or rotated in 3D.
- **Hero B:** a stepped image mask and controlled scroll scale/translation create a different spatial opening. Solid text mattes preserve contrast; no image-dependent essential text reveal.
- **Introduction:** foundation rules expand with scroll, connecting the plane language to the following section.
- **Services:** unequal panel spans, offsets and surface changes create the main composition. Decorative planes respond to scroll; the arrow toggles a larger, translated plane arrangement and rotates, with `aria-pressed` feedback. Hover/focus also highlight the composition. Titles, full summaries and separate contact links remain visible throughout; no layout size changes or hidden summary states occur. Touch uses the explicit button.
- **Next chapter:** a three-step section boundary grows as the lighter section enters; no pinning, scroll hijacking, smooth-scroll replacement, preload curtain or Arabic letter splitting.

GSAP contexts and media-query lifecycles revert on teardown, pointer listeners/tweens are removed and delayed font refresh checks whether the component is still alive. Coarse-pointer/mobile motion is smaller; reduced motion skips scroll/pointer timelines and removes transitions while keeping controls usable. No readable copy starts at opacity zero. GSAP's custom [standard no-charge license](https://gsap.com/community/standard-license/) permits ordinary commercial website use; it is not described as MIT, and its prohibited visual-builder uses are not part of this project.

## Visual refinement evidence

Before screenshots are actual first-pass captures, not recreated mockups. The final package compares them with the final running build.

1. Brass headline crossed the foreground plane in A, reducing contrast. Added an ivory text matte and tightened its placement. Final video inspection also found a brief first-line overlap during a rapid return to the top while the scrubbed timeline caught up; extended the ivory reading plane to both lines.
2. Hero B's small motif crossed the intro paragraph. Repositioned it away from copy; added a solid first-line reading surface and enlarged/shortened the provisional-image caption.
3. Mobile introduction indent and wide base steps weakened the composition. Aligned the intro to the full reading column and contained the stepped base.
4. Header mark looked soft. Used a higher-resolution supplied raster without lossy logo processing and added direct mobile phone access.
5. Native dialog Shift+Tab could land outside the intended focus cycle in Chrome. Added explicit first/last focus wrapping while retaining native modal behavior, Escape, focus return and scroll-lock cleanup.
6. Small brass labels failed automated contrast on stone. Refined the brass token as above.
7. A responsive CSS layer prevented active plane expansion on mobile. Added the active width to the final responsive layer; the geometric movement test now verifies expansion while content bounds stay fixed.

The five-width hero matrix and selected full-size desktop/tablet/compact-mobile captures were inspected. Service composition captures were checked in both languages. The final package contains 20 locale/variant/viewport cases, full-page/hero/services images, selected menu and active-service states, before/after comparisons and real browser videos. Videos are silent Playwright recordings, not a synthetic slideshow; MP4 copies preserve the original browser recording timeline.

## Actual validation

| Check | Result |
| --- | --- |
| Production build | Pass; nine generated static outputs, including routes/metadata utilities |
| Strict TypeScript | Pass; run after build to include generated Next route types |
| ESLint | Pass, zero warnings/errors |
| Unit/component tests | 11 passed across two files: equivalent route mapping, unknown variants, localized menu behavior and unmount scroll-lock cleanup |
| Playwright | **30 passed**, desktop Chrome + emulated touch mobile |
| Viewport checks | 1440, 1280, 768, 390, 360 across Arabic/English A/B; no horizontal overflow or clipped tested headings |
| Accessibility | axe WCAG A/AA checks pass for both variants/locales; keyboard focus, Escape, visible summaries and service controls also exercised |
| Motion | Scroll transforms change; active planes expand while text bounds remain stable; reduced-motion preference changes leave controls usable; repeated navigation has no browser/GSAP warnings |
| No JavaScript | Essential heading and all service summaries remain readable |
| Layout stability | Initial A/B sample routes remain within the proposed <=0.1 layout-shift budget in desktop/mobile tests; not field CWV certification |
| Dependency security | npm audit reports zero vulnerabilities at audit time |
| Preview protection | Noindex meta/header, disallow-all robots and 404 for unknown variant verified |

Initial browser run: 22/26 passed, with focus-cycle and small-text contrast failures. After correction, 26/26 passed. Added geometry/stability checks then found the mobile expansion override (29/30); after fixing it, all 30 pass. Initial and final logs are retained in the review evidence. Typecheck/build were briefly run concurrently during setup, causing transient generated-type file errors; the final sequential checks pass and README/CI enforce build before typecheck. No check is reported as a remote GitHub Actions run.

## Remaining content, asset and validation limits

The public Arabic business-name variants, official English legal name/transliteration, current professional roster/credentials, approved marketing copy and English translations still need client confirmation. The footer identifies copy/translations as pending approval. Seven prototype groups consolidate overlapping public service descriptions; they are not a verified count of departments. No invented years, success rates, clients, awards, testimonials or team portraits are shown.

The conceptual office scene is not an authenticated office photograph. No genuine portraits or complete vector identity were supplied. No confidential client original was committed; public derivatives and their provenance are documented. Full WordPress URL/SEO/schema discovery remains incomplete due to the Phase 00 Cloudflare limitation. No migration redirects, real form processing or new legal/privacy notices are implemented here.

This phase validates Chrome desktop and emulated mobile touch, not physical iOS/Android, Safari/Firefox or assistive-technology certification. Automated axe checks are a basic audit, not a complete WCAG conformance claim. Visual approval, native Arabic editorial review, real-device verification, field performance and complete production SEO/privacy/integration work remain for later phases. No server form or email delivery is claimed. A final runtime request-origin check on Arabic A and English B observed localhost requests only; the offline review index loaded its local specimens and image selectors without broken images. Final video inspection notes and exact windows are retained in `evidence/video-review-notes.md` in the package.

## Review package and milestones

Review directory: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-01-visual-review`.
ZIP: `/Users/omaralshehri/All/Visual projects/ruba-law-phase-01-visual-review.zip`.
Open `index.html` for comparison views, typography/palette specimens, recordings and raw test evidence. Large artifacts remain outside tracked production source.

Local implementation milestone: `ea4300c` (`feat: build bilingual A+ architectural design prototype`). Reading-surface regression fix: `f575370`. Phase 00 baseline: `56abf3e`. Final review-documentation commit is recorded in the package Git evidence and final response. No commits were pushed.

Next step: review Hero A against B and approve a visual direction, typography/motion treatment and content/asset plan. Only after prototype approval should the complete homepage and internal page system be expanded. Do not treat this exploration as final identity, final copy or launch authorization.
