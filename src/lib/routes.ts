export type Locale = "ar" | "en";
export type HeroVariant = "a" | "b";
export function prototypePath(locale: Locale, variant?: HeroVariant): string {
  const prefix = locale === "en" ? "/en" : "";
  return variant ? `${prefix}/preview/${variant}` : prefix || "/";
}
export function oppositeLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}
export function isHeroVariant(value: string): value is HeroVariant {
  return value === "a" || value === "b";
}
export const contact = {
  phone: "+966535553403",
  displayPhone: "+966 53 555 3403",
  whatsapp: "https://api.whatsapp.com/send?phone=966535553403",
} as const;
