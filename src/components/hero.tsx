import Image from "next/image";
import type { HeroVariant, Locale } from "@/lib/routes";
import { getCopy } from "@/content/site";
import { ColumnMotif } from "./icons";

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
                RUBA LAW
              </div>
            </div>
            <h1 id="hero-title">
              <span>{t.heroLine1}</span>
              <span className="hero-line-second">{t.heroLine2}</span>
            </h1>
            <div className="hero-intro">
              <p>{t.heroIntro}</p>

            </div>
          </div>
        </>
      ) : (
        <div className="hero-b-stage">
          <figure className="cinematic-frame">
            <div className="cinematic-image" data-cinematic-image>
              <HeroBackground priority />
            </div>

          </figure>
          <h1 id="hero-title">
            <span>{t.heroLine1}</span>
            <span className="hero-line-second">{t.heroLine2}</span>
          </h1>
          <div className="hero-intro">
            <p>{t.heroIntro}</p>

          </div>
        </div>
      )}
      {variant === "b" && <div className="hero-bridge" aria-hidden="true"><i data-bridge-plane/><i data-bridge-plane/><i data-bridge-plane/></div>}
    </section>
  );
}

/** Optimized derivatives of the owner-approved original library image. */
export function HeroBackground({ priority = false }: { priority?: boolean }) {
  const sizes = priority
    ? "(max-width: 767px) 1160px, (max-width: 1100px) 1320px, (max-width: 1600px) 1675px, 100vw"
    : "(max-width: 767px) 640px, 100vw";
  return (
    <picture>
      {["avif", "webp"].map(format => (
        <source key={format} type={`image/${format}`}
          srcSet={[640, 960, 1440, 1920, 2560].map(width => `/concepts/cinematic-library/ruba-library-${width}.${format} ${width}w`).join(", ")}
          sizes={sizes} />
      ))}
      <Image src="/concepts/cinematic-library/ruba-library-1440.webp" alt="" fill unoptimized loading="eager" fetchPriority={priority ? "high" : "auto"} />
    </picture>
  );
}
