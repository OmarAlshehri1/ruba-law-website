import type { ReactNode } from "react";
import { BrandIntro } from "./brand-intro";
import { introBootstrap } from "@/lib/brand-intro";
import { preload } from "react-dom";
import type { Locale } from "@/lib/routes";
import "@/app/fonts.css";
import "@/app/globals.css";
export function Document({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  preload(
    locale === "ar"
      ? "/fonts/almarai/almarai-400.woff2"
      : "/fonts/source-serif-400-normal-latin.woff2",
    { as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  );
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body><BrandIntro locale={locale}/><script id="ruba-intro-bootstrap" dangerouslySetInnerHTML={{__html:introBootstrap}}/><div id="site-content">{children}</div></body>
    </html>
  );
}
