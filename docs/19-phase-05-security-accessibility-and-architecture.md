# Phase 05 — security, accessibility and architecture

14 December 2026 · local production-build review

## Security implementation and tradeoff

Fresh unpredictable request nonces authorize Next/React scripts, the first-entry bootstrap and JSON-LD. `src/proxy.ts` replaces caller-supplied nonce/CSP headers before rendering, and sends enforcing CSP. Scripts have no production `unsafe-inline` or `unsafe-eval`; executable attributes are prohibited. CSP restricts default resources and connections to self, fonts to self, images to self/data/blob, disables objects, frames, embedding and form actions, and forbids base URI changes. HTTPS requests additionally upgrade insecure resources. Only development allows eval and WebSocket connections for Next debugging/HMR.

`style-src 'unsafe-inline'` is an explicit scoped exception for existing GSAP style mutations, SVG drawing custom properties and server/client inline presentation. It does not authorize inline JavaScript. Tightening styles further would need a reviewed animation/style implementation change. No third-party script, font CDN, map iframe, analytics, chat or form provider is allowed. Telephone/WhatsApp outbound navigation is not an embedded resource fetch; WhatsApp remains an external service described in the privacy draft.

Next's nonce support requires request-time rendering. The main pages were previously statically generated; they now remain server-rendered on demand, with nonce responses private/no-store to prevent nonce reuse from shared HTML caches. Content and responsive hero resources are still present immediately in HTML; no client data fetching or resource-completion gate was added. This intentionally exchanges shared HTML caching for a strict script policy. Font/image/static chunks remain independently cacheable. Performance is measured against the Phase 04 build and must be rechecked on the actual Vercel region/CDN before launch. Do not cache nonce-bearing HTML at a reverse proxy or CDN.

Other headers: X-Content-Type-Options nosniff, X-Frame-Options DENY, strict-origin-when-cross-origin referrer policy and Permissions-Policy disabling camera, microphone, geolocation, payment and USB. HSTS is configured for a Vercel production build, max-age one year; no preload or includeSubDomains is added because unrelated subdomains/email must not be assumed HTTPS-ready. Local HTTP testing is not a TLS/HSTS deployment certification. Vercel domain/certificate/redirect verification remains a future launch action.

## Attack surface and audits

There is no form endpoint, submission storage, authentication, database, uploads or receiving mailbox. No fake success state exists. Contact links point to the published phone/WhatsApp number, require owner confirmation and never send a message during testing. CSP form-action is none; any future real form needs validated server input, origin/rate/abuse controls, delivery/error verification and approved data flows before changing it.

Unknown paths/WordPress admin/login probes return localized real 404s; they are not redirected to the homepage. Error UI does not expose stack traces or secrets. `poweredByHeader` is disabled. Source has no runtime credentials or added tracking. Public source/provenance files contain asset hashes, not authentication tokens. No public source-map upload or error telemetry provider was added.

The local secret scan examines Git-history blobs and current source for high-confidence private-key, AWS/GitHub/Google/Stripe patterns. Reports print file/object/pattern identifiers only, never values. It is a limited detection aid, not proof no secret can exist. Ignored environment files are not packaged. Dependency audit results refer to the shipping pinned package lock; Lighthouse is installed in an isolated external tooling directory, not the application's runtime dependency graph.

CSP tests deliver an actual unnonced script through intercepted HTTP HTML and verify it is blocked in all engines. DevTools `evaluate` can execute privileged automation code and is not treated as a valid page-world injection test. Legitimate intro/menu/motion operations must produce no CSP errors. Nonce uniqueness, spoofed request header replacement and no-store behaviour are also tested.

## Accessibility review

The existing semantic landmarks, localized skip link, single H1, visible service titles/summaries, native modal menu, focus return and equivalent-language controls remain. Header identity retains accessible home-link naming. The intro has immediate Skip/Escape, focus containment and cleanup, reduced-motion bypass, live preference cleanup, storage/no-JS fallbacks and an independent watchdog. Essential text is never hidden behind hover.

Axe WCAG 2.0/2.1/2.2 A/AA checks cover the 26 internal localized pages and both actual homepages across the browser projects. Regression tests also check keyboard menu loops, Escape/focus restoration, touch activation, resize, 360px reflow, font loading, no-JS reading, scroll containment and intro interruption. Representative manual browser review covers Arabic/English desktop/mobile menus, focus order, headlines and service summaries, 360px CSS reflow and reduced motion. Preserve the approved palette and layouts unless a measured failure requires correction.

Automated passes and keyboard review are not a WCAG conformance certificate. Full native VoiceOver/NVDA output, every assistive-technology combination, real-device motor accessibility and a legal Arabic reading review require human specialist/owner validation. No claim of a completed screen-reader certification is made. Lighthouse accessibility scores are separately reported and do not replace the site-wide checks.

## Vercel and build readiness

Pinned npm lockfile and Node 24.x are retained; local `.nvmrc` pins 24.24.0. No framework or GSAP upgrade was made. `vercel.json` declares Next.js, `npm ci`, `npm run build`; no account/project/domain binding or deployment is created. Vercel must use Node 24.x, production-only approved environment values, and Deployment Protection for review deployments.

Internal A/B routes are disabled by default and explicitly blocked on Vercel production even if their opt-in is accidentally set. Existing regression coverage can enable them locally via `RUBA_INTERNAL_PREVIEWS=true`; normal production checks use them disabled. Old unused Plex/Noto faces and an unreferenced architectural concept image are removed from `public`; historical files remain in Git history/local review, not loaded by the production site. Active Almarai faces and Source Serif licences/source hashes remain. The approved hero and its derivatives are unchanged. Social sharing uses an original-symbol-only PNG, not a claim about an office photograph.

The Arabic 700 face is now preloaded alongside 400 because both are used above the fold. Existing responsive AVIF/WebP selection, reserved image dimensions, lazy firm imagery and transform-based motion remain. Large original client photography is never shipped. Static asset caching remains deliberately bounded; changing content-addressing/immutable strategy is unnecessary for this release and should not be claimed complete without versioned asset URLs.

## References

[Next CSP guide](https://nextjs.org/docs/app/guides/content-security-policy) and installed Next 16.5.1 guides were consulted for nonce/rendering behaviour. [Google Web Vitals](https://web.dev/articles/vitals) distinguishes field vitals from lab diagnostics. [Vercel domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) supplies current account-side domain workflow; use exact project-provided records, not copied historical IP recommendations.
