import { headers } from "next/headers";
import type { ReactNode } from "react";
import { BrandIntro } from "./brand-intro";
import { introBootstrap } from "@/lib/brand-intro";
import { preload } from "react-dom";
import type { Locale } from "@/lib/routes";
import "@/app/fonts.css";
import "@/app/globals.css";
export async function Document({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const nonce = (await headers()).get("x-nonce") || undefined;
  preload(
    locale === "ar"
      ? "/fonts/almarai/almarai-400.woff2"
      : "/fonts/source-serif-400-normal-latin.woff2",
    { as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  );
  if(locale === "ar") preload("/fonts/almarai/almarai-700.woff2",{as:"font",type:"font/woff2",crossOrigin:"anonymous"});
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body><BrandIntro locale={locale}/><script nonce={nonce} id="ruba-intro-bootstrap" dangerouslySetInnerHTML={{__html:introBootstrap}}/><div id="site-content">{children}</div></body>
    </html>
  );
}
