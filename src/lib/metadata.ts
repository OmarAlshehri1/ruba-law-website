import type { Metadata } from "next";
export const prototypeMetadata: Metadata = {
  title: "Ruba Law — Design exploration",
  description:
    "Local bilingual design prototype for Ruba Law. Copy and translations pending approval.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export function homepageMetadata(locale: "ar" | "en"): Metadata {
  return {
    ...prototypeMetadata,
    title: locale === "ar" ? "رُبى للمحاماة | الطائف" : "Ruba Law | Taif",
    description: locale === "ar"
      ? "استشارات وعقود وتمثيل قانوني للشركات والأفراد في الطائف. عرض محلي قيد الاعتماد."
      : "Legal advice, contracts and representation for businesses and individuals in Taif. Local preview pending approval.",
    alternates: { canonical: locale === "ar" ? "/" : "/en", languages: { ar: "/", en: "/en" } },
    metadataBase: new URL("https://ruba-law.com"),
  };
}
