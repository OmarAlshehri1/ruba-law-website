# Phase 06 — production preparation and GitHub handoff

14 December 2026. The owner authorizes a final commit and normal push to `main` at https://github.com/OmarAlshehri1/ruba-law-website. Vercel deployment, Bluehost DNS/email changes, WordPress, Google properties, indexing activation and hosting cancellation are not authorized agent actions.

## Preparation

- Approved application UI, fonts, imagery, intro, routing, metadata and security behaviour preserved.
- Standard Next.js detection retained. `vercel.json` now only pins installation to `npm ci`; `package.json` supplies Node 24.x and the standard build command.
- No environment variables/secrets required for initial deployment. Safe optional indexing values and Production-only activation instructions are in `.env.example` and [DEPLOYMENT.md](../DEPLOYMENT.md).
- Hard-coded workstation/asset/audit executable paths removed from current source and documentation. Optional offline tools accept explicit paths/environment variables; no originals or external tools are needed to build the application. Historical Git commits are preserved rather than rewritten.
- Upload exclusions added; actual Next runtime traces contain no project documentation, scripts or tests. A separate production build succeeded after those development folders and reports were removed.
- No tracked ZIPs, recordings or PDFs; no Git-history blob over 5 MB. The largest current tracked file is an approved optimized WebP derivative, approximately 205 KB. Review evidence remains outside Git; no new ZIP was created.

## Fresh validation

A fresh filesystem copy and clean `npm ci` passed with the committed lockfile and supported Node runtime. Production build, TypeScript, ESLint and 38 unit/component tests passed. Chromium desktop/mobile, Firefox and WebKit: 294 browser tests passed, 2 existing Layout Instability API checks skipped in unsupported engines. No tests are claimed to have run remotely yet.

Local crawl: 28 pages, 94 unique internal links/anchors, 20 observed runtime assets, zero issues or browser/CSP errors. Eight HTTP redirect/target cases passed, preserving queries and one-hop host/slash normalization. Dependency security audit reported zero vulnerabilities. Limited high-confidence secret-pattern scan passed; it is not an exhaustive secret-detection guarantee.

The filtered production-mode build used Vercel production mode with indexing disabled and the internal A/B opt-in deliberately set: 12 HTTP/configuration checks passed. Both homepages remained noindex, all four A/B paths were 404, robots disallowed all, sitemap was valid/empty, HSTS was configured, CSP/nonces remained present, unknown/source/environment/Git-file probes were 404. Local HTTP testing does not certify actual Vercel/TLS/DNS behaviour.

Evidence directory: `../ruba-law-phase-06-final-validation/` (not committed). The complete Phase 05 audit remains historical evidence; this phase does not invent fresh field performance data or repeat unchanged visual design work.

## Owner actions and launch gates

Use [DEPLOYMENT.md](../DEPLOYMENT.md): import `main`, Next.js, root `./`, Node 24.x, install `npm ci`, build `npm run build`, default output directory. No initial environment entries are needed. Keep previews protected and non-indexable.

Bluehost authoritative nameservers were rechecked publicly as ns1.bluehost.com/ns2.bluehost.com. Use the exact current apex A and www CNAME values supplied by the owner's Vercel project; preserve nameservers, email records/verification and unrelated subdomains. SPF's apex `a` dependency still needs mail-admin review before web cutover.

Public launch/indexing still requires the full WordPress/SEO/GSC URL inventory and equivalent redirect reconciliation, official business/address and team details, approved services/translations, final legal policies and image rights. GitHub push approval does not settle these facts. Keep existing hosting/backups and follow the rollback plan. Remote `main` hash and working-tree cleanliness are verified after the authorized push and reported in the handoff.
