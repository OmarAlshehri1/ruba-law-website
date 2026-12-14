import type { Metadata } from "next";
import type { Locale } from "./routes";
import { pageLabels, pagePath, type PageId } from "./pages";
import { getCopy, serviceIds, type ServiceId } from "@/content/site";
import { SITE_ORIGIN, pageIndexable } from "./indexing";
export const prototypeMetadata: Metadata = {title:"Ruba Law — Internal design comparison",robots:{index:false,follow:false}};
export function pageTitle(locale: Locale, id: PageId): string {
  if(id==="home") return locale==="ar"?"ربى للمحاماة | استشارات وخدمات قانونية في الطائف":"Ruba Law | Legal advice and representation in Taif";
  const label=id in pageLabels[locale]?pageLabels[locale][id as keyof typeof pageLabels.ar]:getCopy(locale).serviceCopy[id as ServiceId].title;
  return `${label} | ${locale==="ar"?"ربى للمحاماة في الطائف":"Ruba Law, Taif"}`;
}
const descriptions: Record<Locale,Record<string,string>> = {
  ar:{home:"استشارات وصياغة عقود وتمثيل قانوني للشركات والأفراد في الطائف. تعرّف على مجالات عمل ربى للمحاماة وتواصل لمناقشة موضوعك والخطوة التالية.",firm:"تعرّف على ربى للمحاماة في الطائف ومجالات عملها في الاستشارات والعقود والتوثيق والتمثيل القضائي للشركات والأفراد.",team:"تعرّف على فريق ربى للمحاماة ومجالات عمله في المسائل الجنائية والتجارية والعمالية، وتواصل لمناقشة احتياجك القانوني.",services:"استكشف مجالات الممارسة لدى ربى للمحاماة: الشركات والاستشارات والعقود والترافع والتوثيق والتنفيذ والتمثيل أمام اللجان.",contact:"تواصل مع ربى للمحاماة في الطائف عبر الهاتف أو واتساب. اطّلع على موقع المكتب وأوقات العمل والمعلومات المفيدة قبل مناقشة طلبك.",privacy:"سياسة خصوصية موقع ربى للمحاماة: المعلومات وقنوات التواصل والملفات الخارجية والاحتفاظ بالبيانات وطلبات الخصوصية. مسودة للمراجعة القانونية.",terms:"شروط استخدام موقع ربى للمحاماة، وحدود المحتوى العام وطلب الخدمة والروابط وحقوق المحتوى. مسودة للمراجعة القانونية."},
  en:{home:"Legal advice, contract drafting and representation for businesses and individuals in Taif. Explore Ruba Law's practice and discuss your matter and next steps.",firm:"Learn about Ruba Law in Taif and its work in legal advice, contracts, documentation and judicial representation for businesses and individuals.",team:"Meet Ruba Law's team and explore its work in criminal, commercial and labour matters. Contact the firm to discuss your legal needs.",services:"Explore Ruba Law's practice: corporate matters, legal advice, contracts, litigation, documentation, enforcement and committee representation.",contact:"Contact Ruba Law in Taif by telephone or WhatsApp. Find the office location, published opening hours and useful guidance before discussing your matter.",privacy:"Ruba Law website privacy information: contact channels, external services, data retention and privacy requests. Draft for legal review.",terms:"Terms for the Ruba Law website: general information, service requests, links and content rights. Draft for legal review."}
};
export function pageDescription(locale: Locale,id: PageId): string {
  return serviceIds.includes(id as ServiceId)?getCopy(locale).serviceCopy[id as ServiceId].summary:descriptions[locale][id];
}
export function localizedMetadata(locale: Locale,id: PageId): Metadata {
  const title=pageTitle(locale,id),description=pageDescription(locale,id),canonical=pagePath(locale,id),index=pageIndexable(id);
  return {metadataBase:new URL(SITE_ORIGIN),title,description,robots:{index,follow:index,googleBot:{index,follow:index}},
    alternates:{canonical,languages:{ar:pagePath("ar",id),en:pagePath("en",id),"ar-SA":pagePath("ar",id),"en-SA":pagePath("en",id),"x-default":pagePath("ar",id)}},
    openGraph:{type:"website",title,description,url:canonical,siteName:"Ruba Law",locale:locale==="ar"?"ar_SA":"en_SA",alternateLocale:locale==="ar"?["en_SA"]:["ar_SA"],images:[{url:"/social/ruba-law.png",width:1200,height:630,alt:locale==="ar"?"رمز ربى للمحاماة":"Ruba Law brand symbol"}]},
    twitter:{card:"summary_large_image",title,description,images:["/social/ruba-law.png"]}};
}
export function homepageMetadata(locale: Locale): Metadata{return localizedMetadata(locale,"home");}
export async function internalMetadata(locale: Locale,id: PageId): Promise<Metadata>{return localizedMetadata(locale,id);}
