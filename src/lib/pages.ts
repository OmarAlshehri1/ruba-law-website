import { type Locale } from "./routes";
import { serviceIds, type ServiceId } from "@/content/site";
export const pageSlugs = { firm: "the-firm", team: "about", services: "practice-area", contact: "contact", privacy: "privacy", terms: "terms" } as const;
export type MainPage = keyof typeof pageSlugs;
export const serviceSlugs: Record<ServiceId, string> = {
  corporate: "corporate", advice: "legal-advice", contracts: "contracts", litigation: "litigation",
  documentation: "documentation-registration", enforcement: "enforcement", committees: "committees",
};
export type PageId = "home" | MainPage | ServiceId;
export const mainPageIds = Object.keys(pageSlugs) as MainPage[];
export const internalPageIds: Exclude<PageId, "home">[] = [...mainPageIds, ...serviceIds];
export function pagePath(locale: Locale, id: PageId): string {
  const prefix = locale === "en" ? "/en" : "";
  if (id === "home") return prefix || "/";
  const slug = id in pageSlugs ? pageSlugs[id as MainPage] : `practice-area/${serviceSlugs[id as ServiceId]}`;
  return `${prefix}/${slug}`;
}
export function resolvePage(segments: string[]): Exclude<PageId, "home"> | undefined {
  const slug = segments.join("/");
  return internalPageIds.find(id => pagePath("ar", id).slice(1) === slug);
}
export const pageLabels: Record<Locale, Record<MainPage | "home", string>> = {
  ar: { home: "الرئيسية", firm: "عن الشركة", team: "فريق العمل", services: "مجالات الممارسة", contact: "تواصل معنا", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام" },
  en: { home: "Home", firm: "The firm", team: "Our people", services: "Our practice", contact: "Get in touch", privacy: "Privacy policy", terms: "Terms and conditions" },
};

export const primaryNavIds = ["home", "firm", "services", "team", "contact"] as const;
export const primaryNavLabels: Record<Locale, Record<(typeof primaryNavIds)[number], string>> = {
  ar: pageLabels.ar,
  en: { home: "Home", firm: "About Us", services: "Practice Areas", team: "Our Team", contact: "Contact Us" },
};
