# 03 — Design reference research

13 December 2026. Direct Chrome rendering, screenshots and computed styles are primary visual evidence. Web search supplied discovery and official award/studio attribution. No proprietary source, fonts or imagery were copied into application code. Screenshots are local research only.

## Leome & Partners — primary reference

URL: https://leome-and-partners.com/. Direct browser accessible even though the web extraction tool failed. Captures: 1440×1000 desktop, 834×1112 tablet, 390×844 mobile; additional fresh loads at each size, scroll positions, menu, hovered service, footer and services/about/contact pages. The package includes a sampled Chrome screencast encoded as `recordings/leome-browsing.mp4` (silent, sampled playback rather than exact real-time timing). Computed observations: `evidence/leome.json`, `leome-interactions.json` and `leome-hover-and-settled.json`.

| Topic | Observed evidence | Ruba implication |
| --- | --- | --- |
| Initial load | Early reload captures show partial text before the settled hero; the settled image/text composition is complete after a longer wait | Do not make readable content depend on an entrance timeline or mandatory preloader |
| Hero | Centered rectangular brand photograph between two short headline lines; dark field; four small practice labels at the viewport base | Adapt clear hierarchy and a deliberate image/text relationship, with Ruba's identity and approved imagery |
| Palette | Computed body `rgb(5,40,36)` = #052824; main heading `rgb(177,249,225)` = #B1F9E1; secondary headline white | The dark/light relationship is useful; mint/green is Leome's identity, not a Ruba palette |
| Typography | Computed “Brockmann Webfont”, Arial fallback; desktop hero 88px; section headings 64px; service headings 32px | Use a licensed bilingual pair; restrict display scale to a few moments |
| Header | Mark at upper left, mint rectangular menu at upper right; observed 40px outer desktop offsets; fixed navigation layer | Keep contact and locale easier to find, ensure opaque/contrast treatment where header overlaps content |
| Menu | Full-viewport dark navigation with large vertical links; clicked open and screenshot saved | Accessible focus trap, Escape, focus return and visible locale control are required for Ruba; not audited as passing on Leome |
| Grid | Staggered 432px square service units at desktop x≈40,504,968, with deliberate blank grid cells | Use asymmetric rhythm, but fit real Arabic service summaries rather than empty decorative squares |
| Service interaction | Before pointer: five subservice lines computed opacity 0 and translateY 16px; after pointer: opacity approximately 1, translateY 0, overlay scale 0→1. Arrow changes diagonal orientation visually | This confirms the user's concern: essential descriptions are hidden on hover. Ruba must display them by default |
| Scroll | Service elements show differing translateY offsets at sampled scroll positions; imagery and service arrangement change progressively | A modest scroll-linked accent can enhance composition; native scrolling and stable reading order remain |
| Images | Warm architectural/interior brand mockups contrast with flat green; phone image introduces the team area | Commission actual Ruba images; mockups are not evidence of a real office |
| Spacing | Nearly viewport-height hero; generous editorial interludes; tall staggered services | Preserve pacing without excessive empty space or demanding long scrolls to understand services |
| Section transition | Hero gives way to a full-width warm interior image, then a sparse service field and another full-width image | Alternate density and image scale, not repetitive cards |
| Sticky/fixed behavior | Logo/menu remain over scrolling content; captures show overlap with text | Reserve header clearance; test anchors, focus and contrast in both directions |
| Footer | Inset dark panel inside a luminous green/gray border field; large wordmark, navigation, hours, privacy/legal links | Adapt strong closing hierarchy and clear contact routes; omit borrowed gradient treatment and oversized repeated branding |
| Tablet | Fresh-load composition is scaled and reflowed; settled screenshot avoids stale resize animation state | Design tablet deliberately; never rely on desktop CSS only |
| Mobile | Fresh settled 390px capture shows both headline lines and image fitted; hero text approximately 59.7px; scrollWidth 390. Service blocks become a single vertical stream, descriptions still not visible in the resting screenshot | Use explicit summaries, shorter blocks, touch-safe targets and no hover dependency |
| Internal pages | Services uses ruled text rows; About spreads a two-part heading above portraits; Contact is typographic with email and hours | Vary templates by purpose; avoid mechanically repeating the homepage hero |
| Page transitions | Destination pages and menu states were captured; a continuous cross-page transition recording was not made | Do not assert a particular transition duration/easing or reproduce an unverified mechanism |

Hover, scroll transforms and menu opening were actually exercised. Exact easing curves, frame-rate performance, physical touch behavior, keyboard conformance and a full accessibility audit were not measured. Early screenshots taken immediately after viewport changes can show stale animation positions; use `*-settled.png` for final desktop/mobile comparisons, with early captures retained as timing evidence. Fresh reloads are not a physical mobile Safari test.

The footer credits [Lukas Rudrof](https://www.lukas-rudrof.de/). The site links to an [Awwwards entry](https://www.awwwards.com/sites/leome-and-partners); the award page was inaccessible to the research web tool, so no award status is asserted. The studio credit was observed directly, not independently verified as an engagement history.

## Additional industry scan — 15 candidates

All links are direct live sites. “Partial” means only the stated visible material was evaluated; blank hero media is not an intentional design finding. Desktop/tablet/mobile screenshots and DOM evidence exist for completed captures, including blocked states.

| Candidate | Actual observation / limitation | Principle for Ruba |
| --- | --- | --- |
| [Khoshaim & Associates](https://www.khoshaim.com/) — Saudi | Visually inspected: white compact header with red logo block; full-height Riyadh image; restrained positioning text; alternating white editorial content and a red statement/awards field. Some intervening capture regions were blank during animation | Strong regional context, limited brand-color punctuation; avoid unsupported award/scale claims |
| [AS&H](https://www.ashcliffordchance.com/) — Saudi | Visually inspected: panoramic Riyadh hero, simple top navigation, three narrow lower text columns divided by rules. Mobile capture looks like a compressed desktop composition | Borrow clear hierarchy and rules; improve mobile reflow |
| [Al Tamimi](https://www.tamimi.com/) — regional/Saudi presence | Partial visual inspection: blue field, three lower entry blocks for practice/sectors/lawyers, news grid and knowledge section. Hero content did not fully render | Separate navigation tasks; do not copy blue gradients or infer a blank hero was intended |
| [White & Case](https://www.whitecase.com/) | Access Denied page in Chrome; no design inspection | Exclude from shortlist; no visual findings claimed |
| [Quinn Emanuel](https://www.quinnemanuel.com/) | Partial: lime wordmark, dark teal news region, horizontal news blocks, people search and office list. Upper media region remained largely blank | Explicit people/contact discovery; do not copy missing media or huge blank opening |
| [Mishcon de Reya](https://www.mishcon.com/) | Visually inspected with privacy overlay: dark editorial surface, serif headline, monochrome shuttle image, orange functional accents, service introductions below | Confident editorial contrast and distinct image subject; use actual Ruba material and lighter content density |
| [Farrer & Co](https://www.farrer.co.uk/) | Visually inspected with cookie overlay: navy illustrated medallion hero, left service navigation, pale content, visible search and compact team/news sections | Character through commissioned illustration and readable interior templates; no borrowed heritage claims |
| [Linklaters](https://www.linklaters.com/) | Partial: magenta opening state, later article imagery/cards and tech-themed mobile hero; cookie dialog obscures portions | One strong signature color and explicit navigation; not a recommendation to use its loading state |
| [A&O Shearman](https://www.aoshearman.com/) | Visually inspected: vertical desktop wordmark at edge; monochrome city image beside large dark-green serif headline and concise report copy; mobile stacks image under conventional header, cookie notice present | Excellent editorial asymmetry and responsive hierarchy; scale to Ruba's smaller content set |
| [Latham & Watkins](https://www.lw.com/) | Capture failed while retrieving DOM after navigation; no usable visual evidence | Exclude; no design judgment |
| [Baker McKenzie](https://www.bakermckenzie.com/) | Partial: red wordmark and compact navigation above a gray/incomplete opening state and cookie banner | Useful navigation density only; hero and motion not assessed |
| [Pinsent Masons](https://www.pinsentmasons.com/) | Partial: left typographic hero visible beneath a full-height right privacy panel; lower section headings and contact navigation retrieved | Concise positioning; avoid oversized overlays where unnecessary |
| [Elmer Advokater](https://elmer-adv.dk/) | Visually inspected: warm curved timber/glass architectural hero, small wordmark/top navigation, white lower-positioned typographic statement; mobile crop retains the architectural curve and legible copy | Photography can organize the layout; visual warmth need not mean decorative gold effects |
| [Hafnia Law](https://hafnialaw.com/) | Partial: consent panel dominates first viewport; direct DOM shows firm content, but a reliable unobscured composition was not reviewed | No full visual endorsement; evaluate further only if needed |
| [Ario](https://ario.law/) | Chrome connection closed; browser error screenshot saved | Exclude from visual shortlist; award listing is discovery evidence only |

Award/studio discovery: [Elmer — CSS Design Awards](https://www.cssdesignawards.com/sites/elmer-advokater/42467/) identifies We Design We Code and its text/interaction emphasis; [Hafnia — CSS Design Awards](https://www.cssdesignawards.com/sites/hafnia-law/44962/) credits Yellow Umwelt; [Ario — CSS Design Awards](https://www.cssdesignawards.com/sites/ario-law-firm/46666/) credits Ira Gritsay. These listings do not substitute for actual live inspection. Additional discovery included [Gunster/Firmseek](https://www.cssdesignawards.com/sites/gunster/46917/) and [D.Law/Plug & Play](https://www.cssdesignawards.com/sites/d-law/44964/); they were not added to the visual shortlist without direct review.

## Strongest five additional references

1. **A&O Shearman:** best editorial composition reference for Direction A/B; image/type imbalance with an orderly reading hierarchy.
2. **Elmer Advokater:** best architectural art direction reference for Direction C, conditional on authentic Ruba photography.
3. **Khoshaim & Associates:** strongest Saudi-market reference for disciplined branding and local context, without borrowing its claims or scale.
4. **Mishcon de Reya:** distinctive typography/image direction and legible service introductions for A; reduce its density for Ruba.
5. **Farrer & Co:** useful alternative to photography through commissioned illustration and varied interior content layouts for B.

Do not combine signature motifs from all five into one collage. Leome informs the interaction ambition; Ruba's gold/column identity, bilingual content and direct access to counsel determine the actual design.
