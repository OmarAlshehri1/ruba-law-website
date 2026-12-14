"use client";
import { pagePath } from "@/lib/pages";
import type { Locale } from "@/lib/routes";
export function ErrorState({locale,reset}:{locale:Locale;reset:()=>void}) {
  return <main id="main" className="error-page" role="alert"><h1>{locale==="ar"?"تعذر عرض الصفحة":"This page could not be displayed"}</h1><p>{locale==="ar"?"حاول مرة أخرى أو عد إلى الصفحة الرئيسية.":"Try again or return to the homepage."}</p><button type="button" onClick={reset}>{locale==="ar"?"إعادة المحاولة":"Try again"}</button><a href={pagePath(locale,"home")}>{locale==="ar"?"الرئيسية":"Home"}</a></main>;
}
