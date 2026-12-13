# 05 — Proposed bilingual sitemap

Proposal only, dependent on approved content. Arabic is default at `/`; English at `/en/`. Avoid an additional indexable `/ar/` duplicate. Use stable content IDs independent of slugs. Root language remains Arabic rather than redirecting according to browser preferences.

| Page ID | Arabic URL | English URL | Status/content requirement |
| --- | --- | --- | --- |
| home | `/` | `/en/` | Existing homepage content; rewrite/translate with client approval |
| firm | `/the-firm/` | `/en/the-firm/` | New dedicated introduction; confirmed identity required |
| team | `/about/` | `/en/about/` | Preserve old team URL; approve current roster and portraits |
| services | `/practice-area/` | `/en/practice-area/` | Preserve existing service index |
| advice | `/practice-area/legal-advice/` | `/en/practice-area/legal-advice/` | Proposed detail page |
| documentation | `/practice-area/documentation-registration/` | `/en/practice-area/documentation-registration/` | Proposed detail page; scope confirmation |
| contracts | `/practice-area/contracts/` | `/en/practice-area/contracts/` | Proposed detail page |
| disputes | `/practice-area/litigation/` | `/en/practice-area/litigation/` | Consolidate two overlapping entries after approval |
| corporate | `/practice-area/corporate/` | `/en/practice-area/corporate/` | Proposed detail page |
| enforcement | `/practice-area/enforcement/` | `/en/practice-area/enforcement/` | Proposed detail page |
| committees | `/practice-area/committees/` | `/en/practice-area/committees/` | Proposed detail page |
| contact | `/contact/` | `/en/contact/` | Confirm contact details, hours and receiving mailbox |
| privacy | `/privacy/` | `/en/privacy/` | New client/counsel-approved notice |
| terms | `/terms/` | `/en/terms/` | New approved terms/disclaimer |

These are seven candidate service pages, not seven verified practice departments. Do not publish thin pages just to fill the sitemap. If detail copy is unavailable, launch a strong service index with seven addressable sections, keeping proposed detail routes unpublished. Do not add articles, careers, team profile URLs, case studies or a client-logo page without sufficient approved material. Insights may be phase 2 if an editorial owner exists.

## Navigation and language behavior

Desktop: firm, team, services, contact plus visible telephone/consultation CTA and language switch. Arabic labels: عن الشركة، فريق العمل، خدماتنا، تواصل معنا. Homepage sections: positioning → firm introduction → visible service summaries → approved team/credentials → contact. Reviews/partners are optional pending permissions.

Language switch uses the current page ID, including a matching service detail, never always the other homepage. If a translation is unavailable, retain the current page with a clear localized availability message rather than implying equivalence. Production should ship approved pairs together.

HTML `lang="ar" dir="rtl"` or `lang="en" dir="ltr"`; logical padding/margins, intentional icon mirroring, LTR phone/email isolated with `bdi`/direction rules. Translate alt text, errors, form consent, screen-reader labels, metadata and confirmation states. Match meaning and hierarchy, not line breaks or font sizes mechanically.

## Search architecture

Each published page gets a self-canonical and reciprocal `hreflang="ar"`, `hreflang="en"` and `x-default` pointing to Arabic equivalent. Sitemap emits absolute canonical URLs and alternates for approved indexable pairs only. Missing translations, preview environments, form confirmations and errors are excluded. Use one trailing-slash policy; redirect alternate spellings once. Add localized Open Graph, titles/descriptions and appropriate verified LegalService/Organization data. Do not publish unverified ratings, experience claims or license credentials in JSON-LD. No migration redirects are activated during Phase 00.
