# 04 — Three creative directions

Proposals dated 13 December 2026; none is approved. All retain the supplied gold/column R identity, pending vector artwork and confirmation of the full legal name. Palette hex values are proposed interpretations, not official brand guidelines. The review package includes original abstract composition boards, bilingual typography specimens, colors, and real reference screenshots. These boards are research artifacts, not a built homepage or final UI.

## A — The Counsel's Journal (recommended)

**Concept/personality:** a contemporary legal editorial, precise and assured, with selective geometric movement. Inspired by Leome's changes of scale and interactive service composition, translated into Ruba's own gold, ink and paper language. No lion mark, mint palette or copied hero arrangement.

**Palette:** ink #171715, paper #F4F0E7, gold #C2A15A, readable dark brass #80632B. Paper-dominant reading areas alternate with one deep-ink opening and a restrained closing field. Gold organizes rules/accents; paper or ink carries body text.

**Arabic/English typography:** IBM Plex Sans Arabic for clear legal reading and Arabic display; Source Serif 4 for selective English editorial headings, with a neutral sans for small English interface labels. Both candidate families have OFL sources retained in the review package. Start body 18–20px Arabic / 17–18px English with generous locale-specific leading; display approximately 48–72px Arabic and 56–88px English at desktop, reduced substantially on mobile. Validate actual copy, numeral handling and medium-weight availability; the included specimen has regular Arabic only. The visual relationship is editorial hierarchy rather than forcing Arabic into a Latin serif analogy.

**Hero/header:** compact supplied monogram, visible services/team/contact links, language and consultation action. A short Arabic positioning statement anchors the right; a smaller introductory column and fine gold rule balance the left. One cropped authentic detail image may sit off-axis after assets are approved. Without verified photography, use typography and the existing 2D mark rather than a fictional office scene. Hero copy in boards is explicitly draft.

**Photography/sections:** warm, minimally retouched real office/team photographs, natural light and close legal-working details. Sequence dense introductory editorial → an asymmetrical service field → quieter team/qualification narrative → contact. Vary alignment and density; avoid a grid of identical cards.

**Services/interaction:** two unequal-width columns on desktop with staggered ruled panels, clear title and 2–3-line summary always visible, numbered links and an arrow. A small line/plane derived from the column motif shifts on hover, focus or pointer movement within a constrained range. A link leads to details; no arrow click or hover is required to understand scope. Use native DOM order; the visual stagger must not distort reading order.

**Motion:** GSAP only if the approved concept requires coordinated scroll motion; transform a decorative rule or image mask over short ranges. Subtle 180–250ms interface feedback and approximately 450–650ms optional editorial entrance are proposed starting points, not measured Leome timings. Never hide main copy before JS. No scroll hijacking or letter-splitting Arabic.

**Internal pages:** service details use a compact title/summary, anchored content outline, scope list and contact band; team uses real portraits/bios with credential status; contact uses a clear hours/location/form composition. Do not repeat a giant image hero everywhere.

**Mobile/accessibility:** single column, 20–24px gutters, all service summaries visible, no pinned tall service sequence, clear language/consultation controls, non-overlapping sticky header if retained. Keyboard/focus parity; reduced-motion removes decorative transforms; no-JS remains readable. Contrast-test gold pairings and keep text mostly ink/paper.

**Complexity/performance:** medium–high design/interaction effort; moderate JS if animation is isolated. No video/WebGL required. Risk is oversizing service blocks or introducing timeline-based text visibility; control both with content-first layout and testable budgets.

## B — The Legal Register

**Concept/personality:** a calm, typography-led legal institution: lucid, meticulous and approachable. The browsing experience follows an indexed document, with strong page hierarchy and immediate access to useful information. It differs structurally from A through linear reading, minimal imagery and nearly static motion.

**Palette:** warm white #FAF8F2, charcoal #232321, muted gold #B89B60 and rule gray #D7D0C2. An optional deep-brown footer #302C25 maintains the original gold/black affinity without making every section dark.

**Arabic/English typography:** Noto Naskh Arabic for measured display/long-form exploration; IBM Plex Sans Arabic for navigation and dense legal summaries. Source Serif 4 for English headings and body where readable. Noto is a candidate requiring a specific font-file/license check before adoption; no local original fonts were found. Naskh needs Arabic reader review to avoid an overly traditional or religious association. Body 18–20px Arabic, ~18px English; constrained 60–75-character equivalent measure rather than oversized headings.

**Hero/header:** paper canvas, right-aligned Arabic name/positioning and a clear contents column listing services, team and contact. A slim navigation bar stays conventional; locale is a text link, not a floating widget. The supplied logo remains modest. No image-dependent opening.

**Photography/sections:** small authenticated portrait or office detail beside relevant text, never generic courthouse scales. Fine rules, marginal numbers, asymmetric text columns and a documented “how inquiries work” sequence replace image spectacle. No metrics without proof. Distinct service index, team narrative and contact table.

**Services/interaction:** a fully visible ruled index with short summary per row and a normal detail link. Optional extra FAQs use accessible disclosure controls; essential scope remains outside closed panels. Highlight the active row with a rule/color change on pointer, focus or tap. No geometric choreography.

**Motion/internal pages:** CSS color/underline feedback and restrained optional section fades only; no page-loading curtain. Reading pages use an anchored table of contents, strong section titles, clean list rhythm and a small consultation rail. Contact information is readable as ordinary text, not only an embedded map.

**Mobile/accessibility:** naturally linear, stacked service rows, optional in-page contents list and compact header; no sideways data layouts. Long Arabic paragraphs get comfortable leading; display fonts do not compromise small text. Semantics, focus, contrast, zoom and reduced-motion behavior are straightforward to verify.

**Complexity/performance:** low–medium implementation complexity, strongest low-JS and low-image performance potential. Main risk is appearing too academic or generic; custom bilingual typesetting, Ruba's mark and precise content must provide the identity. Best fallback if authentic photography remains unavailable or motion maintenance is a concern.

## C — Space for Counsel

**Concept/personality:** a warm architectural experience, welcoming and materially precise. The identity comes from a real place, natural light, portraiture and the vertical proportions of the column motif. It differs from A/B through image-led chapters and an intimate, human account of the firm.

**Palette:** limestone #E7DFD0, dark walnut #302B25, soft off-white #FBF8F1 and brass #B49354. These are architectural proposals anchored in the supplied gold mark, not extracted proof of the real office's finishes.

**Arabic/English typography:** IBM Plex Sans Arabic with IBM Plex Sans English as a restrained bilingual sans family pairing; selective Source Serif 4 captions/English titles only if needed. Verify licenses/files for every selected face before production. Arabic display 44–64px desktop, body 18–20px; small English supporting headings to keep photographs dominant without sacrificing explanation.

**Hero/header:** wide authentic office image occupies about half the opening; a solid limestone text plane contains the positioning, brief introduction and consultation link. The mark sits on the solid header, not low-contrast over a photograph. Desktop navigation is visible; mobile menu and locale are always discoverable.

**Photography/sections:** a commissioned real-office session is a prerequisite: exterior/arrival context, meeting room, founder/team, working details. Build chapters around arrival → expertise → people → visit/contact. Use portrait and landscape crops deliberately with matte color fields, no synthetic interior or fake team imagery. The board uses a clearly labeled image placeholder until provenance is resolved.

**Services/interaction:** horizontal full-width text bands or paired image/text sections with visible service names and summaries. Decorative vertical brass dividers may shift slightly on focus/hover. A user can read every service without swiping a carousel. Optional gallery supports explicit previous/next controls and captions; it never carries essential facts alone.

**Motion/internal pages:** short image-mask reveals with the text already visible; very small desktop parallax on one image at most. Use CSS or a single small Motion island; no video background, simulated 3D office tour or animated 3D logo. Internal service pages lead with content, while team/firm pages can use portrait-led chapters; contact shows an authentic arrival photo and clear address/hours.

**Mobile/accessibility:** image crops must preserve useful context and people; text planes stack before decorative imagery. Reserve aspect ratios, avoid text on busy photography and ensure all media has approved localized alt text. Disable parallax for reduced motion and touch if it impairs reading. Header cannot obscure the first content line.

**Complexity/performance:** medium engineering, high content/photography dependency. Largest image budget of the three: use responsive crops, a single prioritized LCP image and lazy-loaded secondary photographs. Risk is an attractive but false representation of the office; this direction cannot proceed with unverified rendered scenes.

## Recommendation and approval scope

Choose **A, The Counsel's Journal**, because it addresses the client's preference for a memorable interactive editorial experience while expressing the supplied R/column and gold identity. Its typography-first opening also works while real photography is being commissioned. Borrow Leome's compositional confidence, but make all service summaries visible and the Arabic reading order primary. B is a deliberate alternative if readability/speed and content certainty outweigh motion; C is strongest only when authentic photography is available.

| Decision factor | A | B | C |
| --- | --- | --- | --- |
| Main organizing idea | Editorial asymmetry + selective geometry | Indexed legal document | Real place + human narrative |
| Photography dependency | Medium/optional initially | Low | High, blocking |
| Motion ambition | Moderate and selective | Minimal | Image-led and restrained |
| Implementation effort | Medium–high | Low–medium | Medium + photo production |
| Content discovery | Visible service summaries | Visible ruled index | Visible bands/chapters |
| Key tradeoff | More interaction QA | Less theatrical | Image weight/provenance |

Before final direction approval, review the external boards and bilingual specimens, confirm the public name and desired commercial/individual-client positioning, and agree the photography plan. Approval here selects art direction only; it does not approve factual claims, legal notices, launch or production deployment.
