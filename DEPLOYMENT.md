# Deploy Ruba Law — owner guide

The repository is prepared for Vercel import. **No environment variables or secrets are required for the initial protected deployment.** Indexing and internal comparison routes are disabled by default. GitHub push approval does not approve public cutover, legal/content claims, or indexing.

## 1. Import into Vercel

1. Sign in to your Vercel account → **Add New → Project → Import Git Repository**. Select [OmarAlshehri1/ruba-law-website](https://github.com/OmarAlshehri1/ruba-law-website).
2. Use these settings:

| Setting | Exact value |
|---|---|
| Production branch | `main` |
| Framework preset | **Next.js** (automatic detection) |
| Root directory | `./` (repository root) |
| Node.js | **24.x**, also specified in `package.json` |
| Package manager | npm, committed `package-lock.json` |
| Install command | `npm ci` (the only override in `vercel.json`) |
| Build command | `npm run build` (standard detected command) |
| Output directory | Leave the Next.js default; do not set `out` or `.next` manually |
| Environment variables | None required initially; see safe optional settings below |

3. Keep Vercel's system environment variables enabled. Do not manually set `NODE_ENV` or `VERCEL_ENV`. Do not configure a custom start server or static export: nonce CSP requires request-time Next.js rendering.
4. Deploy from `main`. Open the resulting HTTPS `*.vercel.app` URL and use Deployment Protection for review where available. Test `/`, `/en`, internal pages, menu, language switching, phone/WhatsApp link destinations, reduced motion and the intro in a fresh tab session. Do not send messages or test calls without permission.
5. Confirm `/robots.txt` says `Disallow: /`, `/sitemap.xml` has no `<loc>` URLs, HTML/HTTP robots directives contain `noindex`, unknown paths return 404, and `/preview/a` and `/en/preview/b` return 404. Check the browser console for CSP errors. A low SEO audit score while indexing is blocked is expected.

The approved fonts/images are self-hosted. No image CDN account, database, mail service, analytics ID, API credential or local workstation asset folder is required. Optional historical asset/research tools do not run during installation/build and their external tools are not application dependencies.

## 2. Environment variables

Safe values may be set explicitly for **both Production and Preview**, but omitting them gives the same disabled defaults:

| Variable | Required initially? | Safe initial value | Purpose |
|---|---|---|---|
| `RUBA_LAUNCH_APPROVAL` | No | `disabled` | Explicit indexing launch switch |
| `RUBA_CONTENT_APPROVED` | No | `false` | Blocks indexing until identity/content/migration approval |
| `RUBA_LEGAL_APPROVED` | No | `false` | Keeps draft privacy/terms non-indexable |
| `RUBA_INTERNAL_PREVIEWS` | No | `false` | Historical A/B routes; never enable on Vercel; production rejects them regardless |

Do not add tool-only variables to Vercel. No `NEXT_PUBLIC_*` variables are needed. Do not upload a local `.env` file or copy credentials into Git.

**After domain connection AND all launch gates below are approved:** in Vercel → Project → Settings → Environment Variables, set these for **Production only**:

```dotenv
RUBA_LAUNCH_APPROVAL=approved
RUBA_CONTENT_APPROVED=true
RUBA_LEGAL_APPROVED=true
RUBA_INTERNAL_PREVIEWS=false
```

Set the legal flag only after final counsel-approved policies replace the draft content. With that flag false, the technical sitemap excludes four legal pages (24 URLs instead of 28); this is not permission to launch with unresolved legal obligations. Keep Preview values disabled. Indexing also requires the platform-supplied `VERCEL_ENV=production` and production runtime, so copying launch flags into Preview cannot enable indexing there.

**Rebuild and redeploy from `main` after changing these flags.** Headers use build-time settings and metadata/robots also use server settings; do not reuse an older built artifact. Only enable indexing after reviewing the resulting public HTML, headers, robots and sitemap together. To disable indexing again, restore safe values and rebuild/redeploy.

## 3. Connect the domain using Bluehost

Read-only DNS checks on 14 December 2026 identify `ns1.bluehost.com` and `ns2.bluehost.com` as the publicly advertised authoritative nameservers. Recheck before cutover. Keep Bluehost DNS; **a nameserver change is not needed** for this connection.

Before changing anything, export/screenshot the complete DNS zone and save exact rollback values/TTLs. Back up WordPress database, files/uploads and existing redirects, and verify recoverability. Keep existing hosting active.

1. In Vercel → Project → **Settings → Domains**, add `ruba-law.com` and `www.ruba-law.com`. Use `https://ruba-law.com/` as the canonical destination. Attach both hostnames to the same reviewed project so the app's verified 308 rules can combine www and trailing-slash normalization in one hop. Avoid an additional domain-level redirect that creates a chain; verify combined cases if using a dashboard redirect.
2. Copy the **exact current DNS instructions displayed by Vercel for this project**. Do not use an assumed universal Vercel IP or another project's CNAME. If ownership verification is requested, add the exact additional TXT record Vercel supplies; preserve all other TXT records.
3. In Bluehost Portal → **Hosting → My Plans → cPanel → Domains → Zone Editor → Manage** for `ruba-law.com`. Some accounts expose equivalent DNS controls under Domains; use the editor for the authoritative zone, not domain forwarding.
4. Update only the approved web records:

| Host | Record | Value |
|---|---|---|
| `@` / apex | A | Exact apex A value shown by Vercel |
| `www` | CNAME | Exact project-specific CNAME target shown by Vercel |

Resolve conflicting records for these same web hostnames only, including a stale apex AAAA if Vercel's instructions require it. Do not delete unrelated records or use a wildcard. Preserve the zone's existing mail and subdomain configuration.
5. **Leave MX, SPF, DKIM, DMARC, email verification TXT, mail/autodiscover/autoconfig records and unrelated subdomains untouched.** The observed MX points to `mail.ruba-law.com`; SPF includes `a` and `mx`. Changing the web apex changes what SPF's `a` mechanism authorizes even if the TXT string is unchanged. Have the mail administrator assess this dependency before cutover and approve any email changes separately. Web DNS work alone must not rewrite SPF or remove mail host records.
6. Wait for DNS propagation; verify authoritative and public resolvers. In Vercel, confirm valid domain configuration and an issued SSL certificate. Test HTTPS apex/www, certificate validity, HTTP-to-HTTPS behaviour and combined redirects. Do not promise an exact propagation time.
7. Test both languages, important legacy URLs, assets, menu/intro, actual 404 responses and contact destinations on the domain. Coordinate separately authorized send/receive and SPF/DKIM/DMARC checks with the mail administrator. Monitor both old/new enquiry channels during propagation.

## 4. Google and migration checks

Before public cutover/indexing, resolve:

- Complete WordPress/SEO public URL, sitemap, historic redirect and media/download inventory, reconciled with existing Search Console landing-page/backlink exports. Four legacy pages are content-verified; additional policy/template/host candidates remain unverified. Never enable guessed redirects or redirect unrelated missing pages to the homepage.
- Official bilingual business information and exact address (the old site and a third-party listing disagree), current team details, service scope and translations.
- Final privacy/terms and hosting/log/retention information; image/logo usage rights and accurate provenance. Visual approval does not settle these facts.

Detailed evidence, export instructions and the approval register: [SEO/migration audit](docs/17-phase-05-seo-and-migration-audit.md), [client register](docs/18-phase-05-keywords-and-client-approval.md), [launch runbook](docs/20-phase-05-launch-and-rollback-runbook.md).

Once approved and rebuilt with production indexing enabled:

1. Inspect production HTML and `X-Robots-Tag`: approved pages must no longer be noindex. Robots must allow intended pages and advertise `https://ruba-law.com/sitemap.xml`; the sitemap must contain only canonical approved URLs and language alternates, normally 28 after legal approval. Internal A/B routes remain excluded/404.
2. Preserve the **existing** Google Search Console property and ownership verification records. Invite the correct owner rather than replacing the property. For this same-domain hosting migration, do not use Change of Address. If ownership verification is missing, obtain the exact value from the authorized Google account and add it only with DNS permission.
3. Submit the production sitemap. Inspect representative Arabic/English URLs and legacy redirects; confirm canonicals and hreflang. Check `/about/`, `/practice-area/`, `/contact/` and a combined `www` + slash URL with queries: one permanent hop to the equivalent canonical page, no loops.
4. Monitor sitemap processing, Page indexing, unexpected 404/5xx, canonical selection, search traffic and field Core Web Vitals over the following days/weeks. Local Lighthouse results are not field performance or ranking guarantees. Keep Google Business Profile details consistent only after identity/address approval; do not create duplicate listings. Analytics is not installed or required.

## 5. Rollback

If availability, SSL, important legacy routes or email fails, pause cutover/indexing actions. Restore the recorded approved web DNS records and routing, or promote the last known-good Vercel release if appropriate. Avoid reverting unrelated concurrent mail changes blindly. Recheck WordPress availability, DNS propagation, SSL, contact channels and mail with the responsible owners. Keep backups and existing hosting until an agreed stabilization period and explicit acceptance; do not cancel hosting during migration.

Authoritative interfaces: [Vercel Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs), [Vercel domain configuration](https://vercel.com/docs/domains/working-with-domains/add-a-domain), [Bluehost Zone Editor](https://www.bluehost.com/help/article/dns-management-add-edit-or-delete-dns-entries). Account-specific deployment and DNS changes are performed by the owner, not by this preparation step.

## Optional local audit variables — never needed for Vercel

`RUBA_ASSET_ROOT`: owner-provided original-asset directory; alternatively pass an asset path to its preparation script. `RUBA_LIGHTHOUSE_TOOLS`: external Lighthouse tool installation's `node_modules` directory. `RUBA_CHROME_PATH`: installed Chrome executable for that optional audit. `RUBA_REVIEW_OUTPUT`: optional output directory for the current crawl/HTTP/secret audit reports. `RUBA_AUDIT_URL`: HTTP audit target (default local port 3000). Historical capture helpers use `REVIEW_ORIGIN` (default local port 3000), `REVIEW_PASS` (default `final`) and `INTRO_ENTRY` (optional internal path). Playwright supports `PLAYWRIGHT_JSON_OUTPUT_FILE` for an optional local report destination and standard `CI` behaviour. `NODE_ENV`/`VERCEL_ENV` are framework/platform supplied. None is a credential or required deployment input.
