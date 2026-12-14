# Phase 05 — technical SEO and WordPress migration audit

14 December 2026 · read-only research; local engineering only

## Evidence and inventory limits

Reviewed the Phase 00 discovery set (docs/00–07), subsequent content/route registers (docs/10,13) and the approved Phase 04 implementation/report. Original navigation still yields four recovered public page URLs through public search extraction: https://ruba-law.com/, https://ruba-law.com/about/, https://ruba-law.com/practice-area/, https://ruba-law.com/contact/. Search discovery is not a comprehensive Google index export or proof of present indexability.

Ordinary unauthenticated HTTP rechecked those pages, robots, both robots-advertised sitemap endpoints, conventional WordPress sitemap probes and the public pages REST endpoint. All thirteen requests returned 403 security challenges. No bypass, login, private API or form submission was attempted. Public extraction separately retrieves the four navigation pages; it cannot establish raw canonical, meta robots, schema, historical redirects or complete media/link coverage. Earlier robots evidence advertised `/sitemap.xml` and `/sitemap.rss`; the new challenge does not prove they disappeared.

Machine-readable `research/wordpress-url-inventory.csv` records every recovered page and probed endpoint, language, purpose, current indexability uncertainty, proposed handling, verification and outstanding action. `research/redirect-matrix.csv` distinguishes three known legacy slash normalizations and the verified domain policy from zero speculative content-move redirects. New English and seven service-detail pages are additions; no undiscovered legacy English/service URLs are assumed.

## Additional third-party historical candidates

Semrush Saudi `resource_organic_unique` returned only the homepage in its available ranking-page data; its keyword count is a database observation, not an exhaustive Google index. `backlinks_pages` returned eight URL rows, including the four content-recovered pages, `http://www.ruba-law.com/`, `/privacy-policy/`, `/terms-and-conditions/` and `/elementor-hf/footer/`. Its stored responses are 406; raw backlink counts are not independently validated current links or proof of ranking value. The three additional paths could not be retrieved through public extraction. They are historical candidates, not content-verified pages. Inventory now records four content-verified page URLs, four additional candidates/variants and six discovery endpoints.

Possible privacy/terms destinations and template removal are recorded **inactive**, pending WordPress/SEO/GSC export and content-equivalence review. No policy/template redirect or 410 is enabled from the path name alone. The HTTP/www root is handled by the domain policy after future platform HTTPS validation. Raw third-party reports are included; no claim is made that these eight rows are the complete site or Google index.

## URL handling

Arabic stays at `/`; English stays at `/en`. `/about` remains the team page. Existing service/contact slugs are preserved. Known trailing-slash legacy URLs receive permanent 308 responses to equivalent slashless paths. Exact `www.ruba-law.com` requests normalize to HTTPS non-www; a combined www + trailing-slash request reaches its target in one hop. Queries are retained. Arbitrary host headers never select an external redirect target. Next's built-in slash redirect is disabled in favour of the explicit combined policy; automated tests exercise the interaction.

No `/ar` alias, guessed WordPress permalink, attachment redirect, RSS redirect or homepage catch-all has been invented. Unknown paths, `/wp-admin` and `/wp-login.php` return genuine 404s. These do not prove every historical WordPress URL should be retired; obtain the export before cutover. No mass 410 policy is enabled without an approved removal list. HTTP-to-HTTPS enforcement and actual public-host routing must be smoke-tested on Vercel after future deployment.

## Metadata and language

All 28 localized pages have unique localized titles/descriptions, canonical production URLs, OG/Twitter metadata and an original-brand social card. Descriptions use existing visible practice scopes and restrained terminology. H1/H2 wording and the approved visual composition are preserved; the existing semantic page and service links already express the researched subjects. The firm illustration now has a localized descriptive alternative without claiming it is a photograph of the premises; decorative hero imagery retains empty alternative text and its provenance caption.

Each pair emits reciprocal `ar`, `en`, `ar-SA`, `en-SA` and Arabic `x-default` alternates. Regional tags describe the Saudi target audience, not extra duplicate routes. Both languages self-canonicalize. HTML remains `lang=ar/dir=rtl` or `lang=en/dir=ltr`; those valid base language declarations do not conflict with regional hreflang. A crawl validates actual server HTML rather than relying only on source configuration. Root OG URLs with and without `/` are normalized as equivalent during validation.

## Indexing and sitemap

`NODE_ENV=production` alone is insufficient. Indexing requires all of: production runtime, `VERCEL_ENV=production`, `RUBA_LAUNCH_APPROVAL=approved`, `RUBA_CONTENT_APPROVED=true`. These remain disabled. Legal drafts additionally require `RUBA_LEGAL_APPROVED=true`. Defaults are in `.env.example`; no verification codes, API keys or tracking IDs are present.

Current HTTP headers and metadata say noindex, robots disallows `/`, and the sitemap contains no URLs. Future approved sitemap generation emits only canonical page pairs, with localized alternates and no invented modification timestamps. With general content approved but legal drafts excluded it contains 24 URLs; with separately approved legal content, 28. Internal comparisons are always excluded and noindex. Unit tests simulate these configurations without activating indexing on a running website. Rebuild and redeploy with the same approved environment settings; do not toggle runtime-only flags against an older build's headers.

Noindex is not authentication. Future Vercel previews should also use Deployment Protection where available. Never submit a preview sitemap to Search Console.

## Structured data

WebSite and WebPage share stable production identifiers. Internal pages have BreadcrumbList (at least two ordered ListItems); service details also have Service describing their visible scope. Homepage breadcrumbs are omitted because none are visible. JSON-LD is server-rendered, nonce-authorized and escapes `<` to avoid script-delimiter injection.

Organization, LegalService, ContactPoint and Person were evaluated and deliberately withheld: registered Arabic/English naming, exact location and professional/current-roster verification are outstanding. No ratings, reviews, awards, memberships, credentials, coordinates, nationwide service-area claims or social profiles are inferred. On approval, add one stable `/#organization` entity and reference it from WebSite.publisher and Service.provider; use client-confirmed structured address/phone/logo/sameAs only. Do not insert a partial LocalBusiness identity merely to chase a rich-result score.

Local validation checks JSON parsing, types, stable IDs, language, content consistency and breadcrumb requirements. Remote Google Rich Results Test and Schema.org Validator submission remain owner-side launch checks; there is no claim of remote certification or guaranteed rich results. Generic Service markup does not confer a standalone Google service rich-result entitlement.

## Required owner export before migration

1. WordPress admin → Tools → Export → All content → Download Export File. Include published pages, posts and attachments; supply public content through a secure channel, not database credentials. Export does not replace the database/files backup.
2. SEO plugin: export public title, description, canonical, robots, schema settings, sitemap URL lists and all redirect rules. If no export button exists, supply a CSV with those fields and each permalink. Include attachment pages, uploads/downloads, feeds, query URLs and deleted/historic slugs.
3. Search Console existing domain/URL-prefix property → Performance → Search results → longest useful date range (up to the interface's available history) → Pages → Export. Include separate query/page/country/device exports as useful. Export Page indexing and submitted sitemap status; export Links/top linked pages. Interface exports can be limited; document date range/filter/row limit and use authorized API export for completeness if needed.
4. Supply the public sitemap XML copies from the authorized hosting account if challenges block public retrieval. Ask the host for existing redirect configuration. Reconcile every exported URL to a preserved page, one-hop equivalent permanent redirect, approved retained media/download or justified 404/410. Never redirect unrelated URLs to the homepage.
5. Repeat crawl, query retention, status/chain/canonical/hreflang and backlink landing-page checks against the reconciled inventory before approving cutover.

## Sources

- Existing public pages: [home](https://ruba-law.com/), [team](https://ruba-law.com/about/), [services](https://ruba-law.com/practice-area/), [contact](https://ruba-law.com/contact/). Publication is evidence of claims, not independent verification.
- [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).
- [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [LocalBusiness requirements](https://developers.google.com/search/docs/appearance/structured-data/local-business).
- [Schema.org Service](https://schema.org/Service), [BreadcrumbList](https://schema.org/BreadcrumbList).
