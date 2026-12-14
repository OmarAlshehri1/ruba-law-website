# Phase 03 — content approval and route register

14 December 2026. Local, noindex preview. Extends the published-content inventory in docs/01 and the Phase 02 approval register. Website publication is evidence of a claim, not independent professional-register verification.

## Implemented bilingual route pairs

Arabic has no prefix; every route has an equivalent under `/en`.

| Stable ID | Arabic path | Content / handling |
|---|---|---|
| home | `/` | Approved full-bleed Hero B, corporate Arabic typography refinement |
| firm | `/the-firm` | Dedicated introduction and approach; replaces temporary homepage redirect |
| team | `/about` | Preserves the existing public team URL; does not repurpose it as the firm introduction |
| services | `/practice-area` | Preserves public service index; seven visible descriptions and direct detail links |
| corporate | `/practice-area/corporate` | Formation, amendments, insolvency and IP from the published scope |
| advice | `/practice-area/legal-advice` | Commercial, labour and personal advisory scopes |
| contracts | `/practice-area/contracts` | Drafting and reviewing agreements and obligations |
| litigation | `/practice-area/litigation` | Consolidates the previous two overlapping advocacy/representation descriptions |
| documentation | `/practice-area/documentation-registration` | Contracts, powers of attorney, declarations and rights in rem |
| enforcement | `/practice-area/enforcement` | Judgment enforcement and lawful recovery |
| committees | `/practice-area/committees` | Committee / judicial / quasi-judicial representation |
| contact | `/contact` | Preserves public contact URL; telephone, WhatsApp, address, hours, intake guidance |
| privacy | `/privacy` | Clearly marked draft reflecting current technical behaviour; legal approval required |
| terms | `/terms` | Clearly marked draft; no invented governing law or jurisdiction |

The four recovered original paths `/`, `/about/`, `/practice-area/`, `/contact/` remain reachable. Next's consistent slashless canonical policy redirects trailing-slash forms once with 308. The old temporary 307 `/the-firm` → homepage anchor rule has been removed because the firm page now exists. No speculative WordPress slug redirects are added. Historic service-detail URLs were not recovered; these seven detail paths are documented additions, not claimed legacy URLs. Unknown URLs produce localized actual 404 responses, not blanket homepage redirects.

The full WordPress inventory remains incomplete because prior sitemap access was challenged. A public URL/export, Search Console landing pages and existing redirect rules remain required before migration. No WordPress, DNS or production redirect rule was modified.

## Approval register

| Item | Evidence / current treatment | Approval needed |
|---|---|---|
| Arabic legal identity | Published شركة ربى الأزوري للمحاماة retained; supplied logo/map naming differs | Registered legal name and preferred public spelling |
| English identity | Ruba Law / Ruba Al-Azouri remain provisional | Official English legal/brand naming |
| Corporate Arabic font | Noto Sans Arabic OFL 1.1, actual comparative screenshots and verified source notices | Owner visual sign-off; see docs/12 |
| Official logo | Supplied raster artwork unchanged | Vector master / approved lockup before production |
| Team | اسماء عبدالرحمن الطلحي، امل منصور العتيبي، بدور رداد الربيعي. Names, lawyer roles and short practice profiles derive from the existing public team page | Current roster, name spellings, roles, biographies and English transliterations |
| Credentials | Prior website licensing claims are not independently verified; no licence numbers, degrees, certifications or achievements invented | Current credential evidence before adding those claims |
| Team imagery | No genuine portraits available; typography-led profiles used | Optional real portraits and permission |
| Service content | Published scopes were rechecked through the public service page. No outcome/speed guarantees repeated. Two litigation entries consolidated | Confirm scope, regulated documentation activity, consolidation and final wording |
| Added service explanation | Context paragraphs and initial document checklists are new editorial proposals tied to the published scopes; not statutory advice or promises of acceptance | Lawyer review of all added Arabic wording and English translations |
| Intake guidance | Suggests describing the matter/dates and agreeing a channel before sending sensitive documents | Firm approval of intake practice; no confidential documents were collected or submitted |
| Contact details | Published +966535553403; WhatsApp destination; Al-Sitteen Street, Shahar, Taif; Sun–Thu 09–12 / 17–21, Sat 17–21, Fri closed | Current ownership, precise address, hours and meeting arrangements |
| Forms / email / social | No verified mailbox/social destinations or receiving backend. Not invented; no fake submission form | Supply approved destinations and delivery requirements before adding |
| Image | Exact client IMG_6865.PNG used on the homepage and a lazy responsive derivative on the firm page; caption retained | Image rights/source/authenticity. No claim this depicts the actual office |
| Clients / partners / reviews | Insufficient usable attribution/affiliation/permission; omitted | Evidence and reuse rights before publication |
| Privacy draft | States actual current lack of forms, user accounts and added external analytics; external WhatsApp noted. Controller, hosting/logs/retention and request process remain pending | Firm/legal review and documented real data flows before release |
| Terms draft | Introductory content, separate engagement, no promised results; IP/link guidance. No fabricated jurisdiction, waiver or final liability regime | Full lawyer-approved terms before release |
| Metadata | Localized titles/descriptions, self-canonicals and reciprocal Arabic/English/x-default; still noindex | Approved naming/copy and final public origin |

Published facts do not establish that the team or hours are still current. No claims of guaranteed results, ratings, years of experience or case volumes were added. Legal pages are complete reviewable drafts, not an assertion of a completed compliance programme.

## SEO and production gates

Retain noindex/X-Robots-Tag/robots exclusion throughout local review. Before an authorized release, complete the WordPress URL inventory and redirect validation, approve all copy/legal identity, confirm final domain/slash policy, prepare the approved indexable sitemap and structured data, confirm social/OG assets, accessibility/real-device checks, hosting/log/retention arrangements and any form delivery/spam controls. No speculative credentials/ratings should enter structured data.

A public sitemap and verified LegalService schema remain intentionally deferred until production URLs and business facts are approved. No tracking or cookie-consent feature is invented for a preview without an approved runtime data inventory. Use versioned font/image URLs before long immutable production caching, and repeat performance tests on actual hosting/CDN.
