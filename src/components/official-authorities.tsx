import type { Locale } from "@/lib/routes";
import { Arrow } from "./icons";

// Official destinations. Wordmarks require documented third-party display permission.
const authorities = [
  { ar: "الهيئة السعودية للمحامين", en: "Saudi Bar Association", href: "https://sba.gov.sa/" },
  { ar: "وزارة العدل", en: "Ministry of Justice", href: "https://www.moj.gov.sa/", permissionRequired: true },
  { ar: "وزارة التجارة", en: "Ministry of Commerce", href: "https://mc.gov.sa/" },
  { ar: "الهيئة العامة للعقار", en: "Real Estate General Authority", href: "https://rega.gov.sa/" },
  { ar: "ناجز", en: "Najiz", href: "https://najiz.sa/", permissionRequired: true },
  { ar: "ديوان المظالم", en: "Board of Grievances", href: "https://www.bog.gov.sa/" },
];

export function OfficialAuthorities({ locale }: { locale: Locale }) {
  return (
    <section className="official-authorities section-pad" aria-labelledby="authorities-title">
      <h2 id="authorities-title">{locale === "ar" ? "الجهات والمنصات الرسمية" : "Official Authorities and Platforms"}</h2>
      <ul className="authorities-grid" role="list">
        {authorities.map(authority => (
          <li key={authority.href}>
            {authority.permissionRequired ? (
              <div className="authority-card">
                <span className="authority-name">{authority[locale]}</span><small dir="ltr">{new URL(authority.href).hostname}</small>
              </div>
            ) : (
              <a className="authority-card" href={authority.href} target="_blank" rel="noopener noreferrer">
                <span className="authority-name">{authority[locale]}</span><small dir="ltr">{new URL(authority.href).hostname}</small><Arrow diagonal />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
