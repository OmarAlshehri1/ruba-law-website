# 01 — Existing website audit

13 December 2026. Publicly retrieved content is evidence of what the site publishes, not independent verification of credentials or business registration. Chrome and direct HTTP access encountered Cloudflare. Search extraction retrieved the four navigation pages. Sitemap enumeration, raw SEO/schema inspection and a complete crawl remain blocked.

## Public content inventory

[Homepage](https://ruba-law.com/): Arabic trading name appears as شركة ربى الأزوري للمحاماة. It presents legal counsel for businesses and individuals, a Taif/Shahar location, phone 0535553403 and an eight-plus-years experience claim. The years claim has no supporting dates supplied. A partner-logo section and embedded Google/Trustindex testimonials are present; identities, permissions and original reviews need confirmation. No independently verified achievements, case totals or success rates were established. No approved English legal name was found; “Ruba Law” is the project name.

[Team](https://ruba-law.com/about/): three published profiles: اسماء عبدالرحمن الطلحي (criminal work; described as licensed), امل منصور العتيبي (commercial work), بدور رداد الربيعي (labor/general work; described as licensed). These are website claims only. The repeated image destination suggests a shared placeholder rather than three verified portraits. No license numbers, degree documents or professional-register verification were available. Founder biography and current roster require client approval.

[Services](https://ruba-law.com/practice-area/): eight published entries, with overlapping litigation descriptions: documentation and real-estate registration; legal advice; contract drafting/review; court advocacy; company/business services; enforcement/collection; committee and quasi-judicial representation; judicial representation. Consolidating the two litigation entries is a proposal. Corporate content mentions incorporation, amendments, insolvency and IP; these do not establish separate specialist departments.

[Contact](https://ruba-law.com/contact/): Taif, Shahar, Al-Sitteen Street; +966 53 555 3403. Published hours: Sunday–Thursday 09:00–12:00 and 17:00–21:00; Saturday 17:00–21:00; Friday closed. WhatsApp links to `https://api.whatsapp.com/send?phone=966535553403`. The form asks for full name, optional email, required mobile and message. Extracted content includes generic submission-error text and inconsistent required-email wording. This does not prove actual delivery failure: no form was submitted. Social-heading text is present; specific social URLs and an official email were not established.

## Business identity discrepancy

The supplied full logo reads ربى بنت محمود الازوري and describes advocacy, documentation and legal consultation. The contact map link uses شركة ربى محمود الأزوري للمحاماة والاستشارات القانونية. Confirm registered entity, preferred public name, founder spelling and English transliteration before copy or structured data is finalized.

## SEO and technical inventory

| URL | Retrieved title | Other SEO evidence |
| --- | --- | --- |
| `/` | مكتب محاماة في الطائف | شركة ربى للمحاماة والخدمات قانونية | Raw head unavailable |
| `/about/` | محامون ذوو خبرة في الطائف | فريق شركة ربى للمحاماة | Raw head unavailable |
| `/practice-area/` | خدماتنا | شركة ربى للمحاماة والاستشارات القانونية | Raw head unavailable |
| `/contact/` | تواصل معنا | شركة ربى للمحاماة والاستشارات القانونية | Raw head unavailable |

`robots.txt` returned HTTP 200: disallows `/wp-admin/`, allows `/wp-admin/admin-ajax.php`, advertises `/sitemap.xml` and `/sitemap.rss`. Both advertised endpoints returned HTTP 403 to curl. `/wp-sitemap.xml` and `/sitemap_index.xml` also returned 403; these are probes, not discovered page URLs. Raw description tags, canonical, hreflang, Open Graph, schema and analytics cannot be inferred from extracted text. No English routes or privacy/terms URLs were discovered in the retrieved navigation; this is not evidence of their absence site-wide.

Public image URLs involve `i0.wp.com`; reviews involve Trustindex and Google-hosted images. No media rights or production integrations have been verified. Form plugin, destination mailbox, CRM, spam protection, analytics and consent setup remain unknown. Existing photography has not been authenticated. Preserve current URLs until the redirect inventory is complete.

## Required follow-up

Obtain an authorized WordPress public URL/media export or sitemap copy, SEO metadata export, form configuration and delivery owner, official business details, review/partner permissions, approved biographies and genuine portraits. No admin access is necessary for a public content export. Audit attachment pages, feeds, historic redirects and Search Console landing pages before launch; the present inventory is preliminary.
