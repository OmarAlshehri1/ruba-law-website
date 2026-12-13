import Image from "next/image";
import type { HeroVariant, Locale } from "@/lib/routes";
import { getCopy } from "@/content/site";
import { Arrow, ColumnMotif } from "./icons";

export function Hero({
  locale,
  variant,
}: {
  locale: Locale;
  variant: HeroVariant;
}) {
  const t = getCopy(locale);
  return (
    <section
      className={`hero hero-${variant}`}
      aria-labelledby="hero-title"
      data-hero
      data-variant={variant}
    >
      <div className="hero-topline">
        <p className="eyebrow">{t.eyebrow}</p>
        <span className="hero-location">{t.location}</span>
      </div>
      {variant === "a" ? (
        <>
          <div className="hero-a-stage">
            <div
              className="architectural-object"
              aria-hidden="true"
              data-pointer-stage
            >
              <div className="portal-back" data-portal-plane />
              <div className="portal-middle" data-portal-plane />
              <div className="portal-front" data-portal-plane>
                <ColumnMotif />
                <span className="portal-mark">
                  <Image
                    src="/brand/ruba-monogram.png"
                    alt=""
                    width={142}
                    height={142}
                    unoptimized
                    priority
                  />
                </span>
              </div>
              <span className="portal-step step-one" />
              <span className="portal-step step-two" />
              <div className="architectural-caption" lang="en">
                RUBA LAW <span>A CONSIDERED VIEW</span>
              </div>
            </div>
            <h1 id="hero-title">
              <span>{t.heroLine1}</span>
              <span className="hero-line-second">{t.heroLine2}</span>
            </h1>
            <div className="hero-intro">
              <p>{t.heroIntro}</p>
              <a className="text-link" href="#services">
                {t.discover}
                <Arrow diagonal />
              </a>
            </div>
          </div>
        </>
      ) : (
        <div className="hero-b-stage">
          <figure className="cinematic-frame">
            <div className="cinematic-image" data-cinematic-image>
              <picture>
                <source
                  type="image/avif"
                  srcSet={[640, 960, 1440, 1920, 2560]
                    .map(
                      (width) =>
                        `/concepts/cinematic-library/ruba-library-${width}.avif ${width}w`,
                    )
                    .join(", ")}
                  sizes="(max-width: 767px) 1160px, (max-width: 1100px) 1320px, (max-width: 1675px) 1675px, 100vw"
                />
                <source
                  type="image/webp"
                  srcSet={[640, 960, 1440, 1920, 2560]
                    .map(
                      (width) =>
                        `/concepts/cinematic-library/ruba-library-${width}.webp ${width}w`,
                    )
                    .join(", ")}
                  sizes="(max-width: 767px) 1160px, (max-width: 1100px) 1320px, (max-width: 1675px) 1675px, 100vw"
                />
                <Image
                  src="/concepts/cinematic-library/ruba-library-1440.webp"
                  alt=""
                  fill
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                />
              </picture>
            </div>
            <figcaption>{t.caption}</figcaption>
          </figure>
          <h1 id="hero-title">
            <span>{t.heroLine1}</span>
            <span className="hero-line-second">{t.heroLine2}</span>
          </h1>
          <div className="hero-intro">
            <p>{t.heroIntro}</p>
            <a className="text-link" href="#contact">
              {t.consultation}
              <Arrow diagonal />
            </a>
          </div>
        </div>
      )}
      <div className="hero-bottom">
        <span>{t.architecturalNote}</span>
        <a href="#about">
          {t.scroll}
          <span className="scroll-line" aria-hidden="true" />
        </a>
        <span className="folio" aria-hidden="true">
          R / 01
        </span>
      </div>
      {variant === "b" && <div className="hero-bridge" aria-hidden="true"><i data-bridge-plane/><i data-bridge-plane/><i data-bridge-plane/></div>}
    </section>
  );
}
