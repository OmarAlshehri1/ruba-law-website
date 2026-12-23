import { StructuredData } from "./structured-data";
import { getCopy, serviceIds } from "@/content/site";
import { contact, type Locale, type HeroVariant } from "@/lib/routes";
import { pagePath } from "@/lib/pages";
import { practice } from "@/content/practice";
import { OfficialAuthorities } from "./official-authorities";
import { SuccessPartners } from "./success-partners";
import { homepage } from "@/content/homepage";
import { EditorialSections, SiteFooter } from "./homepage-sections";
import { Header } from "./header";
import { Hero } from "./hero";
import { MotionScene } from "./motion-scene";
import { Arrow, ColumnMotif } from "./icons";

function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="heading-line">
          {line}
        </span>
      ))}
    </>
  );
}
export function Prototype({
  locale,
  variant = "b",
  explicitVariant,
}: {
  locale: Locale;
  variant?: HeroVariant;
  explicitVariant?: HeroVariant;
}) {
  const t = getCopy(locale);
  return (
    <>
      {!explicitVariant && <StructuredData locale={locale} id="home"/>}
      <Header locale={locale} variant={explicitVariant} cinematic={variant === "b"} />
      <MotionScene key={`${locale}-${variant}`}>
        <main id="main" tabIndex={-1}>
          <Hero locale={locale} variant={variant} />
          <section
            id="about"
            className="introduction section-pad"
            aria-labelledby="about-title"
            tabIndex={-1}
          >
            <div className="intro-layout">
              <h2 id="about-title">
                <Lines text={t.introTitle} />
              </h2>
              <div className="intro-copy">
                <p>{t.introText}</p>
                <a href={locale === "ar" ? "/the-firm" : "/en/the-firm"} className="text-link">
                  {homepage[locale].aboutLink}
                  <Arrow diagonal />
                </a>
              </div>
            </div>
          </section>
          <section
            id="services"
            className="services section-pad"
            aria-labelledby="services-title"
            tabIndex={-1}
          >
            <div className="services-heading">
              <h2 id="services-title">
                <Lines text={t.servicesTitle} />
              </h2>
              <p>{t.servicesIntro}</p>
              <div className="service-heading-motif" aria-hidden="true">
                <ColumnMotif />
              </div>
            </div>
            <div className="service-composition">
              {serviceIds.map((id, i) => {
                const service = t.serviceCopy[id];
                return (
                  <article
                    key={id}
                    className={`service-panel service-panel-${i + 1}`}
                    data-service-panel
                    data-service-id={id}
                    aria-labelledby={`service-${id}`}
                  >
                    <div className="panel-header">
                      <button
                        type="button"
                        className="service-trigger"
                        data-service-trigger
                        aria-label={`${t.panelLabel}${service.title}`}
                        aria-pressed="false"
                      >
                        <Arrow diagonal />
                      </button>
                    </div>
                    <div className="panel-art" aria-hidden="true">
                      <i data-service-plane />
                      <i data-service-plane />
                      <i data-service-plane />
                    </div>
                    <div className="service-content">
                      <h3 id={`service-${id}`}>{service.title}</h3>
                      <p>{service.summary}</p>
                      <ul className="home-service-scopes">{practice[locale][id].scopes.slice(0, 2).map(scope => <li key={scope}>{scope}</li>)}</ul>
                      <a href={pagePath(locale,id)} className="service-contact">
                        {locale === "ar" ? "تفاصيل الخدمة" : "Explore this service"}
                        <Arrow />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <EditorialSections locale={locale} />
          <OfficialAuthorities locale={locale} />
          <SuccessPartners locale={locale} />
          <section
            id="contact"
            className="contact section-pad"
            aria-labelledby="contact-title"
            tabIndex={-1}
          >
            <div className="contact-heading">
              <h2 id="contact-title">
                <Lines text={t.contactTitle} />
              </h2>
              <a className="contact-phone" href={`tel:${contact.phone}`}>
                <span>{t.call}</span>
                <bdi>{contact.displayPhone}</bdi>
                <Arrow diagonal />
              </a>
            </div>
            <div className="contact-details">
              <div>
                <h3>{t.addressLabel}</h3>
                <p>{t.address}</p>
                <a
                  className="text-link"
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.whatsapp}
                  <Arrow diagonal />
                </a>
              </div>
              <div>
                <h3>{t.hoursLabel}</h3>
                {t.hours.map((h) => (
                  <p key={h}>{h}</p>
                ))}
              </div>
              <div className="footer-monogram" aria-hidden="true">
                <ColumnMotif />
              </div>
            </div>
          </section>
        </main>
      </MotionScene>
      <SiteFooter locale={locale} variant={explicitVariant} />
    </>
  );
}
