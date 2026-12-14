import { Header } from "./header";
import { SiteFooter } from "./homepage-sections";
import { pagePath } from "@/lib/pages";
import type { Locale } from "@/lib/routes";
export function MissingPage({locale}:{locale:Locale}) {
  return <><Header locale={locale}/><main id="main" className="error-page" tabIndex={-1}><span aria-hidden="true">404 /</span><h1>{locale==="ar"?"الصفحة غير موجودة":"Page not found"}</h1><p>{locale==="ar"?"قد يكون الرابط غير صحيح أو تغير عنوان الصفحة. يمكنك العودة إلى الرئيسية أو تصفح مجالات الممارسة.":"The link may be incorrect or the page address may have changed. Return home or explore the practice areas."}</p><nav aria-label={locale==="ar"?"روابط بديلة":"Alternative destinations"}><a href={pagePath(locale,"home")}>{locale==="ar"?"الرئيسية":"Home"}</a><a href={pagePath(locale,"services")}>{locale==="ar"?"مجالات الممارسة":"Our practice"}</a></nav></main><SiteFooter locale={locale}/></>;
}
