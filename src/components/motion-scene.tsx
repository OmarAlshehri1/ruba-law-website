"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Motion affects geometry only. Server-rendered text is never hidden. */
export function MotionScene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia();
    const cleanups: (() => void)[] = [];
    const context = gsap.context(() => {
      media.add(
        {
          all: "all",
          reduced: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 768px)",
          fine: "(pointer: fine)",
        },
        ({ conditions }) => {
          const { reduced, desktop, fine } = conditions ?? {};
          const mediaCleanups: (() => void)[] = [];
          element.dataset.motion = reduced ? "reduced" : "ready";
          if (reduced) return;
          const hero = element.querySelector<HTMLElement>("[data-hero]");
          const planes = gsap.utils.toArray<HTMLElement>(
            "[data-portal-plane]",
            element,
          );
          if (planes.length)
            gsap.from(planes, {
              x: (_, target: HTMLElement) =>
                target.classList.contains("portal-front") ? -36 : 52,
              duration: 1.3,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform",
            });
          if (hero) {
            if (planes.length)
              gsap.to(planes, {
                y: (i) => -(desktop ? 45 : 14) * (i + 1),
                x: (i) => (desktop ? 22 : 5) * (i - 1),
                rotation: (i) => (i === 1 && desktop ? -3 : 0),
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.8,
                },
              });
            if (element.querySelector("[data-cinematic-image]"))
              gsap.to("[data-cinematic-image]", {
                scale: 1.055,
                yPercent: 2,
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: 1,
                },
              });
            const pointerStage = hero.querySelector<HTMLElement>(
              "[data-pointer-stage]",
            );
            if (fine && desktop && pointerStage) {
              const xTo = gsap.quickTo(pointerStage, "x", {
                duration: 0.85,
                ease: "power3.out",
              });
              const yTo = gsap.quickTo(pointerStage, "y", {
                duration: 0.85,
                ease: "power3.out",
              });
              const move = (event: PointerEvent) => {
                const bounds = hero.getBoundingClientRect();
                xTo(((event.clientX - bounds.left) / bounds.width - 0.5) * 16);
                yTo(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
              };
              const leave = () => {
                xTo(0);
                yTo(0);
              };
              hero.addEventListener("pointermove", move);
              hero.addEventListener("pointerleave", leave);
              mediaCleanups.push(() => {
                hero.removeEventListener("pointermove", move);
                hero.removeEventListener("pointerleave", leave);
                xTo.tween.kill();
                yTo.tween.kill();
              });
            }
          }
          if (element.querySelector(".hero-b")) {
            let entrance: gsap.core.Tween | undefined;
            const revealHero = () => {
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              entrance?.revert();
              entrance = gsap.fromTo(element.querySelectorAll(".hero-b h1, .hero-b .hero-intro"),
                { x: 18 }, { x: 0, duration: .75, stagger: .08, ease: "power3.out", clearProps: "transform" });
            };
            if (document.documentElement.dataset.brandIntro === "active") window.addEventListener("ruba:intro:reveal", revealHero, { once: true });
            else revealHero();
            mediaCleanups.push(() => { window.removeEventListener("ruba:intro:reveal", revealHero); entrance?.revert(); });
          }
          gsap.utils.toArray<HTMLElement>("[data-editorial-rule]", element).forEach((rule) => {
            gsap.from(rule, { scaleX: 0.25, transformOrigin: "center", ease: "none",
              scrollTrigger: { trigger: rule, start: "top 95%", end: "top 55%", scrub: 0.6 } });
          });
          if (element.querySelector("[data-bridge-plane]")) gsap.from("[data-bridge-plane]", {
            scaleX: 0.6, transformOrigin: "center", stagger: 0.05, ease: "none",
            scrollTrigger: { trigger: "#about", start: "top bottom", end: "top 65%", scrub: 0.6 },
          });
          if (element.querySelector("[data-foundation-line]")) gsap.from("[data-foundation-line]", {
            scaleX: 0.28,
            transformOrigin: "center",
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.65,
            },
          });
          gsap.utils
            .toArray<HTMLElement>("[data-service-panel]", element)
            .forEach((panel, index) => {
              const decoration = panel.querySelectorAll<HTMLElement>(
                "[data-service-plane]",
              );
              gsap.from(decoration, {
                x: (i) => (i + 1) * (desktop ? 26 : 10),
                y: (i) => -(i + 1) * 10,
                rotation: index % 2 ? 5 : -5,
                stagger: 0.03,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 100%",
                  end: "top 35%",
                  scrub: 0.6,
                },
              });
            });
          gsap.utils.toArray<HTMLElement>("[data-internal-plane]", element).forEach((plane, i) => {
            gsap.from(plane, { scaleX: 0.65, x: (i % 2 ? -1 : 1) * (desktop ? 32 : 12), transformOrigin: "center", ease: "none",
              scrollTrigger: { trigger: plane, start: "top 95%", end: "top 45%", scrub: 0.6 } });
          });
          const refresh = () => ScrollTrigger.refresh();
          let alive = true;
          document.fonts.ready.then(() => {
            if (alive) refresh();
          });
          return () => {
            alive = false;
            mediaCleanups.splice(0).forEach((fn) => fn());
          };
        },
      );
      // Toggle remains a usable button on touch and with reduced motion.
      gsap.utils
        .toArray<HTMLElement>("[data-service-panel]", element)
        .forEach((panel) => {
          const button = panel.querySelector<HTMLButtonElement>(
            "[data-service-trigger]",
          );
          if (!button) return;
          const toggle = () => {
            const active = button.getAttribute("aria-pressed") !== "true";
            button.setAttribute("aria-pressed", String(active));
            panel.dataset.active = String(active);
          };
          button.addEventListener("click", toggle);
          cleanups.push(() => button.removeEventListener("click", toggle));
        });
    }, element);
    return () => {
      media.revert();
      cleanups.splice(0).forEach((fn) => fn());
      context.revert();
      delete element.dataset.motion;
    };
  }, []);
  return (
    <div ref={root} className="motion-scene">
      {children}
    </div>
  );
}
