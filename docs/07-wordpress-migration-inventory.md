# 07 — Preliminary WordPress migration inventory

13 December 2026. Four page URLs discovered through public navigation and reviewed by web extraction. No exhaustive URL inventory is claimed: robots-advertised sitemaps and browser/raw-source retrieval were blocked by Cloudflare. HTTP 403 on a sitemap probe does not establish that the resource is missing.

| Old absolute URL | Purpose | Proposed Arabic destination | Handling | Confidence |
| --- | --- | --- | --- | --- |
| https://ruba-law.com/ | Homepage | `/` | Preserve; no redirect | Discovered and content retrieved |
| https://ruba-law.com/about/ | Team | `/about/` | Preserve; do not repurpose as generic firm page | Discovered and content retrieved |
| https://ruba-law.com/practice-area/ | Services | `/practice-area/` | Preserve; detail pages are additions | Discovered and content retrieved |
| https://ruba-law.com/contact/ | Contact | `/contact/` | Preserve; verify new delivery integration | Discovered and content retrieved |

External destinations: WhatsApp `https://api.whatsapp.com/send?phone=966535553403`; Google Maps location linked from contact/home. Keep approved phone/map destination. Partner and testimonial media are not authorization to republish third-party branding or personal review text.

## Endpoint checks

| Resource | Discovery | Direct HTTP result | Action |
| --- | --- | --- | --- |
| `/robots.txt` | Conventional public endpoint | 200 | Recreate intentionally; remove WP-specific rules only on replacement launch |
| `/sitemap.xml` | Advertised in robots | 403 challenge | Obtain authorized sitemap copy; replace with localized XML at launch |
| `/sitemap.rss` | Advertised in robots | 403 challenge | Inspect actual old feed before deciding compatibility/redirect |
| `/wp-sitemap.xml` | Probe only | 403 challenge | Unknown existence; do not invent redirect |
| `/sitemap_index.xml` | Probe only | 403 challenge | Unknown existence; do not invent redirect |

## Migration register to complete

For every URL collect: decoded/encoded URL, source of discovery, status and redirect chain, canonical, title/description, language, indexability, inbound traffic/backlinks, media references, final destination, redirect rationale, owner approval and validation result. Request WordPress page/post/attachment export, public sitemap export, current redirect rules and Search Console top landing pages. Include historic slug changes, uploads, feeds, attachment pages and query variants. Preserve necessary public downloads with permission; do not migrate private data.

Prefer preserved paths. Where a confirmed URL changes, use one-hop permanent redirects to its closest equivalent. Do not blanket redirect missing pages to the homepage. Deliberately removed content uses an appropriate 404/410 after review. Avoid open redirect parameters. Do not create speculative rules for unobserved English pages or guessed WordPress slugs.

## Launch checks (future)

Stage redirects as data before configuration, validate every discovered legacy URL, then check chains, loops, canonical targets and locale. Crawl both locales for internal links, image/download failures and metadata. Confirm form delivery with an authorized test, robots/sitemap accessibility and preview noindex removal. Retain a WordPress backup and agreed rollback plan before any cutover. No WordPress, DNS, redirects or infrastructure were changed during this phase.
