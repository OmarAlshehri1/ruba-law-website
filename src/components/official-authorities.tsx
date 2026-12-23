import Image from "next/image";
import type { Locale } from "@/lib/routes";
import { Arrow } from "./icons";

// Official marks supplied by their authorities. The owner confirmed commercial display permission.
const authorities = [
  { ar: "الهيئة السعودية للمحامين", en: "Saudi Bar Association", href: "https://sba.gov.sa/", logo: "sba.svg", width: 177, height: 52 },
  { ar: "وزارة العدل", en: "Ministry of Justice", href: "https://www.moj.gov.sa/", logo: "moj.webp", width: 170, height: 190, permissionRequired: true },
  { ar: "وزارة التجارة", en: "Ministry of Commerce", href: "https://mc.gov.sa/", logo: "mc.svg", width: 135, height: 48 },
  { ar: "الهيئة العامة للعقار", en: "Real Estate General Authority", href: "https://rega.gov.sa/", logo: "rega.png", width: 2774, height: 880 },
  { ar: "ناجز", en: "Najiz", href: "https://najiz.sa/", logo: "najiz.svg", width: 123, height: 64, permissionRequired: true },
  { ar: "ديوان المظالم", en: "Board of Grievances", href: "https://www.bog.gov.sa/", logo: "bog.svg", width: 7635, height: 3456 },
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
                <Image className="authority-logo" src={`/authorities/${authority.logo}`} alt={authority[locale]} width={authority.width} height={authority.height} unoptimized /><small dir="ltr">{new URL(authority.href).hostname}</small>
              </div>
            ) : (
              <a className="authority-card" href={authority.href} target="_blank" rel="noopener noreferrer">
                <Image className="authority-logo" src={`/authorities/${authority.logo}`} alt={authority[locale]} width={authority.width} height={authority.height} unoptimized /><small dir="ltr">{new URL(authority.href).hostname}</small><Arrow diagonal />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
