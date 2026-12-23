"use client";

import { useEffect, useRef, useState } from "react";
import { brandSymbol } from "@/content/brand-symbol";

export function FooterBrandMark() {
  const mark = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = mark.current;
    if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      setRevealed(true);
      observer.disconnect();
    }, { threshold: .4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const viewBox = `0 0 ${brandSymbol.width} ${brandSymbol.height}`;
  return (
    <span ref={mark} className="footer-mark" data-revealed={revealed} aria-hidden="true">
      <svg viewBox={viewBox} className="footer-mark-depth" fill="none">
        {brandSymbol.paths.map((part, index) => (
          <path key={index} d={part.d} pathLength="1" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        ))}
      </svg>
      <svg viewBox={viewBox} className="footer-mark-face">
        <image href="/brand/ruba-symbol.webp" width={brandSymbol.width} height={brandSymbol.height} />
      </svg>
      <svg viewBox={viewBox} className="footer-mark-outline" fill="none">
        {brandSymbol.paths.map((part, index) => (
          <path key={index} d={part.d} pathLength="1" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        ))}
      </svg>
    </span>
  );
}
