import { pagePath, pageLabels, type PageId } from "./pages";
import type { Locale } from "./routes";
import { SITE_ORIGIN } from "./indexing";
import { getCopy, serviceIds, type ServiceId } from "@/content/site";
import { pageDescription, pageTitle } from "./metadata";
/** Organization/LegalService/ContactPoint/Person deliberately omitted pending identity verification.
 * Publication on the old site is not proof of registered naming or current professional status. */
export function structuredData(locale: Locale,id: PageId){
  const url=SITE_ORIGIN+pagePath(locale,id),home=SITE_ORIGIN+pagePath(locale,"home"),website=SITE_ORIGIN+"/#website";
  const service=serviceIds.includes(id as ServiceId),label=id in pageLabels[locale]?pageLabels[locale][id as keyof typeof pageLabels.ar]:getCopy(locale).serviceCopy[id as ServiceId].title;
  const crumbs=[{name:pageLabels[locale].home,item:home},...(service?[{name:pageLabels[locale].services,item:SITE_ORIGIN+pagePath(locale,"services")}]:[]),...(id!=="home"?[{name:label,item:url}]:[])];
  const graph:Record<string,unknown>[]=[{"@type":"WebSite","@id":website,url:SITE_ORIGIN+"/",name:"Ruba Law",inLanguage:["ar-SA","en-SA"]},{"@type":"WebPage","@id":url+"#webpage",url,name:pageTitle(locale,id),description:pageDescription(locale,id),inLanguage:locale==="ar"?"ar-SA":"en-SA",isPartOf:{"@id":website},...(id!=="home"?{breadcrumb:{"@id":url+"#breadcrumb"}}:{})},
    ...(id!=="home"?[{"@type":"BreadcrumbList","@id":url+"#breadcrumb",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,...c}))}]:[])];
  if(service)graph.push({"@type":"Service","@id":url+"#service",name:label,description:pageDescription(locale,id),url,mainEntityOfPage:{"@id":url+"#webpage"}});
  return {"@context":"https://schema.org","@graph":graph};
}
export function serializeJsonLd(value: unknown): string{return JSON.stringify(value).replace(/</g,"\\u003c");}
