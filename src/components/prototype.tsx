import { getCopy, serviceIds } from "@/content/site";
import { contact, type Locale, type HeroVariant } from "@/lib/routes";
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
  variant = "a",
  explicitVariant,
}: {
  locale: Locale;
  variant?: HeroVariant;
  explicitVariant?: HeroVariant;
}) {
  const t = getCopy(locale);
  return (
    <>
      <Header locale={locale} variant={explicitVariant} />
      <MotionScene key={`${locale}-${variant}`}>
        <main id="main" tabIndex={-1}>
          <Hero locale={locale} variant={variant} />
          <section
            id="about"
            className="introduction section-pad"
            aria-labelledby="about-title"
            tabIndex={-1}
          >
            <div className="section-label">
              <span className="tiny-square" aria-hidden="true" />
              {t.introLabel}
              <span className="section-index" aria-hidden="true">
                01 /
              </span>
            </div>
            <div className="intro-layout">
              <h2 id="about-title">
                <Lines text={t.introTitle} />
              </h2>
              <div className="intro-copy">
                <p>{t.introText}</p>
                <a href="#contact" className="text-link">
                  {t.consultation}
                  <Arrow diagonal />
                </a>
              </div>
            </div>
            <div className="intro-foundation">
              <span className="foundation-note">
                <Lines text={t.introAside} />
              </span>
              <div className="foundation-lines" aria-hidden="true">
                <i data-foundation-line />
                <i data-foundation-line />
                <i data-foundation-line />
                <i data-foundation-line />
              </div>
              <span className="folio" aria-hidden="true">
                R / 02
              </span>
            </div>
          </section>
          <section
            id="services"
            className="services section-pad"
            aria-labelledby="services-title"
            tabIndex={-1}
          >
            <div className="section-label">
              <span className="tiny-square" aria-hidden="true" />
              {t.servicesLabel}
              <span className="section-index" aria-hidden="true">
                02 /
              </span>
            </div>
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
                      <span className="service-number" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="service-note">{service.note}</span>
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
                      <a href="#contact" className="service-contact">
                        {t.discuss}
                        <Arrow />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <section
            className="next-chapter section-pad"
            aria-labelledby="next-title"
          >
            <div className="chapter-boundary" aria-hidden="true">
              <i data-boundary-plane />
              <i data-boundary-plane />
              <i data-boundary-plane />
            </div>
            <div className="section-label">
              <span className="tiny-square" aria-hidden="true" />
              {t.nextLabel}
              <span className="section-index" aria-hidden="true">
                03 /
              </span>
            </div>
            <div className="next-layout">
              <h2 id="next-title">
                <Lines text={t.nextTitle} />
              </h2>
              <div>
                <p>{t.nextText}</p>
                <a
                  className="circle-link"
                  href="#contact"
                  aria-label={t.consultation}
                >
                  <Arrow diagonal />
                </a>
              </div>
            </div>
          </section>
          <footer
            id="contact"
            className="contact section-pad"
            aria-labelledby="contact-title"
            tabIndex={-1}
          >
            <div className="section-label">
              <span className="tiny-square" aria-hidden="true" />
              {t.contactLabel}
            </div>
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
            <div className="footer-bottom">
              <span>{t.footerNote}</span>
              <span className="footer-wordmark" lang="en">
                RUBA LAW
              </span>
              <a href="#main">
                {t.backTop}
                <Arrow />
              </a>
            </div>
          </footer>
        </main>
      </MotionScene>
    </>
  );
}
