"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { pagePath, pageLabels, primaryNavIds, primaryNavLabels, type PageId } from "@/lib/pages";
import { getCopy } from "@/content/site";
import {
  contact,
  oppositeLocale,
  prototypePath,
  type HeroVariant,
  type Locale,
} from "@/lib/routes";
import { Arrow, ColumnMotif } from "./icons";

export function Header({
  locale,
  variant,
  cinematic = false,
  pageId = "home",
}: {
  locale: Locale;
  variant?: HeroVariant;
  cinematic?: boolean;
  pageId?: PageId;
}) {
  const t = getCopy(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [opened, setOpened] = useState(false);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const busy = useRef(false);
  const previousOverflow = useRef("");
  const langHref = pageId === "home" ? prototypePath(oppositeLocale(locale), variant) : pagePath(oppositeLocale(locale), pageId);
  function close(returnFocus = true) {
    if (!dialog.current?.open || busy.current) return;
    busy.current = true;
    const finish = () => {
      dialog.current?.close();
      document.documentElement.style.overflow = previousOverflow.current;
      setOpened(false);
      busy.current = false;
      if (returnFocus) trigger.current?.focus();
    };
    animation.current?.kill();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    animation.current = gsap
      .timeline({ onComplete: finish })
      .to(dialog.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.35,
        ease: "power3.inOut",
      });
  }
  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const items = Array.from(
      dialog.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      ) ?? [],
    );
    const first = items[0],
      last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  function open() {
    if (!dialog.current || dialog.current.open) return;
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.current.showModal();
    setOpened(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current?.kill();
      animation.current = gsap
        .timeline()
        .fromTo(
          dialog.current,
          { clipPath: "polygon(0 0,100% 0,100% 0,72% 0,72% 0,0 0)" },
          {
            clipPath: "polygon(0 0,100% 0,100% 100%,72% 100%,72% 100%,0 100%)",
            duration: 0.65,
            ease: "power3.inOut",
          },
        )
        .fromTo(
          dialog.current.querySelectorAll("[data-menu-item]"),
          { y: 48 },
          { y: 0, duration: 0.65, stagger: 0.07, ease: "power3.out" },
          0.12,
        );
    } else {
      dialog.current.style.clipPath = "none";
    }
  }
  useEffect(() => {
    const menuElement = dialog.current;
    return () => {
      animation.current?.kill();
      if (menuElement?.open)
        document.documentElement.style.overflow = previousOverflow.current;
    };
  }, []);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reset = () => {
      if (!desktop.matches || !dialog.current?.open) return;
      animation.current?.kill();
      dialog.current.close();
      document.documentElement.style.overflow = previousOverflow.current;
      busy.current = false;
      setOpened(false);
      document.querySelector<HTMLElement>(".desktop-nav a")?.focus();
    };
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);
  useEffect(() => {
    if (!cinematic) return;
    const header = document.querySelector<HTMLElement>(".site-header");
    const update = () => header?.setAttribute("data-scrolled", String(window.scrollY > 64));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [cinematic]);
  const links = primaryNavIds.map(id => [id, primaryNavLabels[locale][id]] as const);
  const active = pageId === "team" ? "firm" : pageId in pageLabels[locale] ? pageId : "services";
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header className={`site-header${cinematic ? " cinematic-header" : ""}`} data-scrolled="false">
        <nav className="desktop-nav" aria-label={t.menuLabel}>
          {links.map(([id, label]) => (
            <a key={id} href={pagePath(locale, id)} aria-current={active === id ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-identity-block">
          <div className="header-actions">
            <a
              className="language-switch"
              href={langHref}
              hrefLang={oppositeLocale(locale)}
              lang={oppositeLocale(locale)}
              aria-label={t.switchLanguage}
            >
              {locale === "ar" ? "English" : "العربية"}
            </a>
            <a
              className="mobile-contact"
              href={`tel:${contact.phone}`}
              aria-label={t.call}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m7 3 3 5-2 2c1 3 3 5 6 6l2-2 5 3c-1 3-3 5-6 4C9 19 5 15 3 9 2 6 4 4 7 3Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a className="header-contact" href={pagePath(locale, "contact")}>
              {t.consultation}
              <Arrow diagonal />
            </a>
            <button
              ref={trigger}
              className="menu-trigger"
              onClick={open}
              aria-label={t.menu}
              aria-haspopup="dialog"
              aria-expanded={opened}
              aria-controls="main-menu"
            >
              <span>{t.menu}</span>
              <span className="menu-icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
          <Link
            prefetch={false}
            href={prototypePath(locale, variant)}
            className="brand"
            aria-label={`${t.brand} — ${t.brandDescription}`}
          >
            <Image
              src="/brand/ruba-symbol.webp"
              width={64}
              height={59}
              alt=""
              priority
              unoptimized
            />
          </Link>
        </div>
      </header>
      <noscript>
        <style>{`.cinematic-header { background: #F4F0E7; color: #171715; }.cinematic-header .header-contact {color: #171715;}`}</style>
        <nav className="fallback-nav" aria-label={t.menuLabel}>
          {links.map(([id, label]) => (
            <a key={id} href={pagePath(locale, id)} aria-current={active === id ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </noscript>
      <dialog
        ref={dialog}
        id="main-menu"
        className="menu-dialog"
        aria-label={t.menuLabel}
        onKeyDown={trapFocus}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <div className="menu-top">
          <a className="menu-brand-symbol" href={prototypePath(locale,variant)} aria-label={`${t.brand} — ${t.brandDescription}`}><Image src="/brand/ruba-symbol.webp" width={86} height={78} alt="" unoptimized/></a>
          <button className="menu-close" onClick={() => close()} autoFocus>
            {t.close}
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="menu-content">
          <nav aria-label={t.menuLabel}>
            {links.map(([id, label]) => (
              <a
                data-menu-item
                key={id}
                href={pagePath(locale, id)} aria-current={active === id ? "page" : undefined}
                onClick={() => close(false)}
              >
                <span>{label}</span>
                <Arrow diagonal />
              </a>
            ))}
          </nav>
          <div className="menu-architecture" aria-hidden="true">
            <ColumnMotif />
          </div>
        </div>
        <div className="menu-bottom">
          <span>{t.location}</span>
          <a href={`tel:${contact.phone}`} dir="ltr">
            {contact.displayPhone}
          </a>
          <a
            href={langHref}
            aria-label={t.switchLanguage}
            lang={oppositeLocale(locale)}
          >
            {locale === "ar" ? "English" : "العربية"}
          </a>
        </div>
      </dialog>
    </>
  );
}
