import Image from "next/image";
import { pagePath, pageLabels, primaryNavIds, primaryNavLabels, type PageId } from "@/lib/pages";
import { homepage } from "@/content/homepage";
import { getCopy } from "@/content/site";
import { contact, oppositeLocale, prototypePath, type Locale, type HeroVariant } from "@/lib/routes";
import { Arrow, ColumnMotif } from "./icons";

export function EditorialSections({ locale }: { locale: Locale }) {
  const t = homepage[locale];
  return <>
    <section id="approach" className="approach section-pad" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="approach-heading"><h2 id="approach-title">{t.whyTitle.split("\n").map(line => <span className="heading-line" key={line}>{line}</span>)}</h2><p>{t.whyIntro}</p></div>
      <div className="approach-body"><div className="approach-column" aria-hidden="true"><ColumnMotif /></div><ol className="principles">{t.principles.map(([title, text]) => <li key={title}><i data-editorial-rule aria-hidden="true"/><h3>{title}</h3><p>{text}</p></li>)}</ol></div>
    </section>
    <section id="people" className="people section-pad" aria-labelledby="people-title" tabIndex={-1}>
      <div className="people-heading"><h2 id="people-title">{t.peopleTitle.split("\n").map(line => <span className="heading-line" key={line}>{line}</span>)}</h2><p>{t.peopleIntro}</p></div>
      <div className="people-list">{t.people.map(([name, role, scope]) => <article className="person" key={name}><i data-editorial-rule aria-hidden="true"/><h3>{name}</h3><div><span className="person-role">{role}</span><p>{scope}</p></div><a href={pagePath(locale,"contact")} aria-label={`${t.peopleContact} — ${name}`}><Arrow diagonal /></a></article>)}</div>
    </section>
  </>;
}
export function SiteFooter({ locale, variant, pageId = "home" }: { locale: Locale; variant?: HeroVariant; pageId?: PageId }) {
  const t = homepage[locale], c = getCopy(locale);
  const languagePath = pageId === "home"
    ? prototypePath(oppositeLocale(locale), variant)
    : pagePath(oppositeLocale(locale), pageId);
  return (
    <footer className="site-footer section-pad">
      <div className="footer-identity-panel">
        <a className="footer-identity" href={pagePath(locale, "home")}>
          <Image src="/brand/ruba-symbol.webp" alt="" width={78} height={72} unoptimized />
          <span>{t.footerIdentity}</span>
        </a>
      </div>
      <div className="footer-content-panel">
        <div className="footer-contact">
          <a className="footer-phone" href={`tel:${contact.phone}`} dir="ltr">{contact.displayPhone}</a>
          <p>{c.address}</p>
          <a className="footer-whatsapp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            {c.whatsapp}<Arrow diagonal />
          </a>
        </div>
        <nav className="footer-primary" aria-label={locale === "ar" ? "روابط التذييل" : "Footer navigation"}>
          {primaryNavIds.map(id => (
            <a key={id} href={pagePath(locale, id)} aria-current={pageId === id ? "page" : undefined}>
              {primaryNavLabels[locale][id]}
            </a>
          ))}
        </nav>
        <div className="footer-meta">
          <small>{t.copyright}</small>
          <nav aria-label={t.legal}>
            <a href={pagePath(locale, "privacy")}>{pageLabels[locale].privacy}</a>
            <a href={pagePath(locale, "terms")}>{pageLabels[locale].terms}</a>
            <a href={languagePath} hrefLang={oppositeLocale(locale)} lang={oppositeLocale(locale)} aria-label={c.switchLanguage}>
              {locale === "ar" ? "English" : "العربية"}
            </a>
            <a href="#main">{c.backTop} ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
