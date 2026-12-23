import Image from "next/image";
import type { Locale } from "@/lib/routes";

type Partner = { name: Record<Locale, string>; logo: string; width: number; height: number };

// Publication requires verified names, affiliations and authorized logo files.
const partners: Partner[] = [];

export function SuccessPartners({ locale }: { locale: Locale }) {
  if (partners.length === 0) return null;
  return (
    <section className="success-partners section-pad" aria-labelledby="partners-title">
      <h2 id="partners-title">{locale === "ar" ? "شركاء النجاح" : "Success partners"}</h2>
      <ul>{partners.map(partner => (
        <li key={partner.logo}>
          <Image src={partner.logo} alt={partner.name[locale]} width={partner.width} height={partner.height} />
        </li>
      ))}</ul>
    </section>
  );
}
