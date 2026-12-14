import type { CSSProperties } from "react";
import type { Locale } from "@/lib/routes";
import { brandSymbol } from "@/content/brand-symbol";
/** Traced outlines construct the supplied artwork, then resolve to its original pixels. */
export function BrandIntro({ locale }: { locale: Locale }) {
  return <dialog id="brand-intro" className="brand-intro" aria-label={locale === "ar" ? "ربى للمحاماة — مقدمة الموقع" : "Ruba Law — brand introduction"} suppressHydrationWarning>
    <div className="intro-curtain" aria-hidden="true"><i/><i/><i/></div>
    <div className="intro-art" aria-hidden="true">
      <svg viewBox={`0 0 ${brandSymbol.width} ${brandSymbol.height}`} fill="none" className="intro-symbol">
        <g className="intro-outlines">{brandSymbol.paths.map((part, i) => <path key={i} d={part.d} pathLength="1" stroke="currentColor" strokeWidth="1.15" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" style={{"--draw-delay":`${part.area > 10000 ? .25 : .34 + i * .07}s`,"--draw-duration":`${part.area > 10000 ? 1.25 : .5}s`} as CSSProperties}/>)}</g>
        <image href="/brand/ruba-symbol.webp" x="0" y="0" width={brandSymbol.width} height={brandSymbol.height} className="intro-original"/>
      </svg>
    </div>
    <button type="button" className="intro-skip" autoFocus>{locale === "ar" ? "تخطي المقدمة" : "Skip introduction"}<span aria-hidden="true">↗</span></button>
  </dialog>;
}
