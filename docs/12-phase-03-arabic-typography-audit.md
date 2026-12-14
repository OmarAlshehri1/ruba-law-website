# Arabic corporate typography audit and decision

14 December 2026. Actual computed-style inspections and Ruba browser comparisons; no proprietary reference fonts copied into the project.

## Reference observations

| Reference | Computed families | Observed desktop hierarchy |
|---|---|---|
| [Saudi Aramco Arabic](https://www.aramco.com/ar) | `ManifaPro3, sans-serif` and `Haradh, sans-serif` | Feature h2: 64px / 64px, weight 300 (ManifaPro3); editorial h2: 44px / 52.8px, weight 400 (Haradh); introductory h2: 28px / 37.324px; body/navigation samples: 18px / 27–32px; navigation buttons 20px / 30px, computed weight 600; letter-spacing normal. |
| [SABIC Arabic](https://www.sabic.com/ar) | `SabicHeadlineLight`, `SabicHeadlineRegular`, `SabicLight` with Arial/sans-serif fallback | h1/h2: 36px / 46px, computed weight 200 in the inspected components; body: 15–16px / 21–22.5px, weight 400; navigation: 12px / 18px, weight 300; letter-spacing normal. |

These are computed declarations from specific live components, not a claim that either site uses DIN Next Arabic or Frutiger Arabic. The registered font-face names/weights and loaded status are also saved. A computed family declaration alone does not establish the actual glyph fallback for every character.

SABIC loaded normally in Chrome. Direct Chrome navigation to Aramco first failed with HTTP/2 protocol errors and then timed out with HTTP/2 disabled. Its live HTML, CSS, scripts and fonts were therefore delivered to the browser through a curl HTTP/1.1 request bridge. The DOM was rendered at the actual Aramco origin and computed styles were inspected. Images/media and third-party requests were blocked in this fallback. Its reference screenshots are consequently **text/style audit captures, not complete photographic reproductions**. Font response bodies were only passed to the browser; proprietary font files were not saved, bundled or committed. Raw computed evidence and the failed direct attempts are retained in the external review folder.

The useful common principles are restrained hierarchy, comfortable paragraph sizes, ordinary Arabic shaping and natural spacing. Ruba does not copy the references' proprietary families or reproduce their entire scales; a 64px reference heading is not a requirement for this smaller law-firm site.

## Candidate rights and evaluation

| Candidate | Verified rights source | Decision |
|---|---|---|
| DIN Next Arabic | [Monotype/MyFonts licensing](https://www.myfonts.com/collections/din-next-arabic-font-monotype-imaging?tab=licensing) | Commercial webfont licence required. No client webfont entitlement supplied; no files downloaded or used. |
| Frutiger Arabic | [Official MyFonts family/licensing](https://www.myfonts.com/collections/frutiger-arabic-font-linotype) | Commercial webfont licence required. No client webfont entitlement supplied; no files downloaded or used. |
| Noto Sans Arabic | [Google Fonts upstream OFL](https://github.com/google/fonts/blob/main/ofl/notosansarabic/OFL.txt), [upstream family](https://github.com/notofonts/arabic) | Selected. OFL 1.1 permits web embedding and redistribution under its conditions. Full notice included with deployed files. |
| Tajawal | [Google Fonts upstream OFL](https://github.com/google/fonts/blob/main/ofl/tajawal/OFL.txt), [family repository](https://github.com/googlefonts/tajawal) | Legally usable comparison. Regular/medium and actual bold face tested. Its more geometric construction was less suitable for Ruba's continuous reading copy in the inspected comparison. |
| IBM Plex Sans Arabic | Existing licensed project family | Baseline and a restrained-hierarchy control comparison. Even with reduced sizes, it retains the visual character the owner asked to replace. |

Ruba's actual homepage content was rendered in Chrome at 1440px and 390px for the previous typography, a corporate-hierarchy Plex control, Noto and Tajawal. Identical content was retained in the comparisons, including the existing diacritics, to isolate the type decision. Hero, about and services screenshots are included. Noto/Plex heading trials use weight 600; Tajawal uses its available real 700 face rather than a fabricated semibold. Font synthesis was disabled for the final candidate comparisons. Comparisons were inspected visually before implementation.

## Selected system

Noto Sans Arabic 400 for body, 500 for medium headings/controls and 600 for main headings. The production homepage hero is 42–60px on desktop and roughly 29–38px on narrow screens, with a 1.6–1.65 line-height. Main editorial headings are 32–44px desktop and 29px mobile; body copy is generally 18px desktop and 16px mobile with approximately 1.85–1.9 leading. Small controls and labels have a separate compact hierarchy. Internal pages use the same family and compatible heading sizes.

No Arabic tracking, decorative italic treatment or character-splitting animation. Unnecessary Arabic diacritics were removed from editorial copy. The official raster logo artwork was not modified. English Source Serif 4 typography remains in place.

Noto was selected for conventional readable Arabic construction, reliable mixed text/numeral coverage, real medium/semibold weights and verifiable web rights. The visual result also depends on reduced headline scale, improved supporting-text size and consistent spacing, not merely a family swap.

## Font preparation and loading

Google Fonts supplied the selected 400/500/600 source files. They were converted/subset to WOFF2 with existing FontTools 4.51.0, preserving Arabic shaping features. The chosen Unicode coverage includes Latin basics, Arabic blocks, punctuation and presentation forms. No glyph artwork was redrawn. Source URLs, original download hashes, output hashes and sizes are in `public/fonts/noto-sans-arabic/sources.json`; OFL.txt is alongside the files. The full original copyright/license notice is retained.

Only selected Noto derivatives are added to runtime assets. Tajawal trial files stay in the external licensed comparison package. Reference fonts stay out of both production assets and the review ZIP. All runtime fonts are self-hosted, display swap, with the Arabic regular face preloaded. No Google Fonts runtime connection is introduced. Font cache headers use a modest one-hour freshness window; future public release should use content-versioned asset URLs before long immutable caching.

## Evidence

External `typography/` contains reference computed-style JSON, desktop/mobile reference captures, licence notices, source metadata, actual candidate screenshots, selected-homepage screenshots and comparison measurements. Browser/axe, direction, font loading and layout stability validation are reported separately in the Phase 03 completion report.
