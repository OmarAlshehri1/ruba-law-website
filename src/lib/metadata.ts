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
    title: locale === "ar" ? "ربى للمحاماة | الطائف" : "Ruba Law | Taif",
    description: locale === "ar"
      ? "استشارات وعقود وتمثيل قانوني للشركات والأفراد في الطائف. عرض محلي قيد الاعتماد."
      : "Legal advice, contracts and representation for businesses and individuals in Taif. Local preview pending approval.",
    alternates: { canonical: locale === "ar" ? "/" : "/en", languages: { ar: "/", en: "/en", "x-default": "/" } },
    metadataBase: new URL("https://ruba-law.com"),
  };
}

export async function internalMetadata(locale: "ar" | "en", id: import("./pages").PageId): Promise<Metadata> {
  const { pageLabels, pagePath } = await import("./pages");
  const { getCopy } = await import("@/content/site");
  const title = id in pageLabels[locale] ? pageLabels[locale][id as keyof typeof pageLabels.ar] : getCopy(locale).serviceCopy[id as import("@/content/site").ServiceId].title;
  return { ...prototypeMetadata, metadataBase: new URL("https://ruba-law.com"),
    title: `${title} | ${locale === "ar" ? "ربى للمحاماة" : "Ruba Law"}`,
    description: locale === "ar" ? `${title} — شركة ربى الأزوري للمحاماة في الطائف. محتوى قيد الاعتماد.` : `${title} — Ruba Law in Taif. Content pending approval.`,
    alternates: { canonical: pagePath(locale,id), languages: { ar:pagePath("ar",id), en:pagePath("en",id), "x-default":pagePath("ar",id) } },
  };
}
