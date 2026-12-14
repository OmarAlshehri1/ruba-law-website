import Image from "next/image";
import { pagePath, type PageId } from "@/lib/pages";
import { homepage } from "@/content/homepage";
import { getCopy } from "@/content/site";
import { contact, oppositeLocale, prototypePath, type Locale, type HeroVariant } from "@/lib/routes";
import { Arrow, ColumnMotif } from "./icons";

export function EditorialSections({ locale }: { locale: Locale }) {
  const t = homepage[locale];
  return <>
    <section id="approach" className="approach section-pad" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="section-label"><span className="tiny-square" aria-hidden="true" />{t.whyLabel}<span className="section-index">03 /</span></div>
      <div className="approach-heading"><h2 id="approach-title">{t.whyTitle.split("\n").map(line => <span className="heading-line" key={line}>{line}</span>)}</h2><p>{t.whyIntro}</p></div>
      <div className="approach-body"><div className="approach-column" aria-hidden="true"><ColumnMotif /><span>R /</span></div><ol className="principles">{t.principles.map(([title, text], i) => <li key={title}><i data-editorial-rule aria-hidden="true"/><span className="principle-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div>
    </section>
    <section id="people" className="people section-pad" aria-labelledby="people-title" tabIndex={-1}>
      <div className="section-label"><span className="tiny-square" aria-hidden="true" />{t.peopleLabel}<span className="section-index">04 /</span></div>
      <div className="people-heading"><h2 id="people-title">{t.peopleTitle.split("\n").map(line => <span className="heading-line" key={line}>{line}</span>)}</h2><p>{t.peopleIntro}</p></div>
      <div className="people-list">{t.people.map(([name, role, scope], i) => <article className="person" key={name}><i data-editorial-rule aria-hidden="true"/><span className="person-index">0{i+1}</span><h3>{name}</h3><div><span className="person-role">{role}</span><p>{scope}</p></div><a href={pagePath(locale,"contact")} aria-label={`${t.peopleContact} — ${name}`}><Arrow diagonal /></a></article>)}</div>
    </section>
  </>;
}
export function SiteFooter({ locale, variant, pageId = "home" }: { locale: Locale; variant?: HeroVariant; pageId?: PageId }) {
  const t = homepage[locale], c = getCopy(locale);
  return <footer className="site-footer section-pad">
    <div className="footer-grid"><a className="footer-identity" href="#main"><Image src="/brand/ruba-monogram.png" alt="" width={52} height={52} unoptimized/><span>{t.footerIdentity}</span></a>
      <nav aria-label={locale === "ar" ? "روابط التذييل" : "Footer navigation"}><a href={pagePath(locale,"firm")}>{c.nav.about}</a><a href={pagePath(locale,"services")}>{c.nav.services}</a><a href={pagePath(locale,"team")}>{t.peopleLabel}</a><a href={pagePath(locale,"contact")}>{c.nav.contact}</a></nav>
      <div className="footer-direct"><a href={`tel:${contact.phone}`} dir="ltr">{contact.displayPhone}</a><a href={pageId === "home" ? prototypePath(oppositeLocale(locale), variant) : pagePath(oppositeLocale(locale),pageId)} lang={oppositeLocale(locale)}>{locale === "ar" ? "English" : "العربية"}</a></div>
    </div>
    <div className="footer-meta"><small>{t.copyright}</small><nav aria-label={t.legal}><a href={pagePath(locale,"privacy")}>{t.privacy}</a><a href={pagePath(locale,"terms")}>{t.terms}</a><a href="#main">{c.backTop} ↑</a></nav></div>

  </footer>;
}
