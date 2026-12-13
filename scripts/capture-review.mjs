import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const output = path.resolve(
  process.cwd(),
  "../ruba-law-phase-01-visual-review",
);
const origin = process.env.REVIEW_ORIGIN || "http://127.0.0.1:3000";
for (const folder of ["screenshots", "recordings", "evidence"])
  await fs.mkdir(path.join(output, folder), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const measurements = [];
const widths = [
  [1440, 1000],
  [1280, 900],
  [768, 1024],
  [390, 844],
  [360, 800],
];
try {
  for (const locale of ["ar", "en"])
    for (const variant of ["a", "b"])
      for (const [width, height] of widths) {
        const page = await browser.newPage({
          viewport: { width, height },
          deviceScaleFactor: 1,
          isMobile: width < 768,
          hasTouch: width < 768,
        });
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
          if (message.type() === "warning" && message.text().includes("GSAP"))
            errors.push(message.text());
        });
        const url = `${origin}${locale === "en" ? "/en" : ""}/preview/${variant}`;
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1500);
        const name = `${locale}-hero-${variant}-${width}`;
        await page.screenshot({
          path: path.join(output, "screenshots", `${name}-hero.png`),
        });
        await page.screenshot({
          path: path.join(output, "screenshots", `${name}-full.png`),
          fullPage: true,
        });
        // Explicit scroll coordinates avoid centering a section taller than the viewport.
        await page.evaluate(() => {
          const section = document.getElementById("services");
          window.scrollTo({
            top:
              (section?.offsetTop ?? 0) -
              parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue(
                  "--header",
                ),
              ) -
              16,
            behavior: "instant",
          });
        });
        await page.waitForTimeout(900);
        await page.screenshot({
          path: path.join(output, "screenshots", `${name}-services.png`),
        });
        if (variant === "a" && [1440, 390].includes(width)) {
          const button = page.locator("[data-service-trigger]").first();
          await button.click();
          await page.waitForTimeout(850);
          await page.screenshot({
            path: path.join(
              output,
              "screenshots",
              `${name}-service-active.png`,
            ),
          });
          await page.evaluate(() =>
            window.scrollTo({ top: 0, behavior: "instant" }),
          );
          await page
            .getByRole("button", {
              name: locale === "ar" ? "القائمة" : "Menu",
              exact: true,
            })
            .click();
          await page.waitForTimeout(850);
          await page.screenshot({
            path: path.join(output, "screenshots", `${name}-menu.png`),
          });
        }
        measurements.push({
          url,
          width,
          height,
          errors,
          ...(await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            lang: document.documentElement.lang,
            dir: document.documentElement.dir,
            fonts: document.fonts.status,
            headings: [
              ...document.querySelectorAll("h1,.service-content h3"),
            ].map((e) => ({
              text: e.textContent,
              width: e.clientWidth,
              scrollWidth: e.scrollWidth,
            })),
            missingImages: [...document.images]
              .filter((i) => !i.complete || !i.naturalWidth)
              .map((i) => i.src),
          }))),
        });
        await page.close();
        console.log("Captured", name);
      }
  await fs.writeFile(
    path.join(output, "evidence/visual-matrix.json"),
    JSON.stringify(measurements, null, 2),
  );
  const recordings = [
    {
      name: "desktop-ar-a-browsing",
      locale: "ar",
      variant: "a",
      width: 1440,
      height: 1000,
      mobile: false,
    },
    {
      name: "desktop-en-b-browsing",
      locale: "en",
      variant: "b",
      width: 1440,
      height: 1000,
      mobile: false,
    },
    {
      name: "mobile-ar-a-browsing",
      locale: "ar",
      variant: "a",
      width: 390,
      height: 844,
      mobile: true,
    },
    {
      name: "services-en-interaction",
      locale: "en",
      variant: "a",
      width: 1440,
      height: 1000,
      mobile: false,
    },
  ];
  const recordManifest = [];
  for (const spec of recordings) {
    const { name, locale, variant, width, height, mobile } = spec;
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      isMobile: mobile,
      hasTouch: mobile,
      recordVideo: {
        dir: path.join(output, "recordings"),
        size: { width, height },
      },
    });
    const page = await context.newPage();
    const video = page.video();
    await page.goto(
      `${origin}${locale === "en" ? "/en" : ""}/preview/${variant}`,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);
    if (!name.startsWith("services")) {
      if (!mobile) {
        await page.mouse.move(width * 0.25, 350, { steps: 25 });
        await page.waitForTimeout(500);
        await page.mouse.move(width * 0.8, 450, { steps: 25 });
        await page.waitForTimeout(600);
      }
      await page
        .getByRole("button", {
          name: locale === "ar" ? "القائمة" : "Menu",
          exact: true,
        })
        .click();
      await page.waitForTimeout(1200);
      await page
        .getByRole("dialog")
        .getByRole("button", { name: locale === "ar" ? /إغلاق/ : /Close/ })
        .click();
      await page.waitForTimeout(650);
      const target = await page
        .locator("#services")
        .evaluate((e) => e.getBoundingClientRect().top + scrollY);
      for (let y = 0; y <= target - 100; y += mobile ? 90 : 120) {
        await page.evaluate(
          (top) => window.scrollTo({ top, behavior: "instant" }),
          y,
        );
        await page.waitForTimeout(95);
      }
      await page.waitForTimeout(650);
    }
    for (const i of [0, 1, 3]) {
      const panel = page.locator("[data-service-panel]").nth(i);
      await panel.evaluate((e) =>
        window.scrollTo({
          top: e.getBoundingClientRect().top + scrollY - 110,
          behavior: "smooth",
        }),
      );
      await page.waitForTimeout(750);
      const button = panel.locator("[data-service-trigger]");
      if (mobile) await button.tap();
      else {
        await button.hover();
        await page.waitForTimeout(250);
        await button.click();
      }
      await page.waitForTimeout(1100);
      await button.click();
      await page.waitForTimeout(500);
    }
    if (!name.startsWith("services")) {
      await page
        .locator(".next-chapter")
        .evaluate((e) =>
          window.scrollTo({
            top: e.getBoundingClientRect().top + scrollY - 100,
            behavior: "smooth",
          }),
        );
      await page.waitForTimeout(1500);
      await page
        .locator("#contact")
        .evaluate((e) =>
          window.scrollTo({
            top: e.getBoundingClientRect().top + scrollY - 100,
            behavior: "smooth",
          }),
        );
      await page.waitForTimeout(1200);
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      await page.waitForTimeout(500);
      await page.locator(".language-switch").click();
      await page.waitForURL(
        `**${locale === "ar" ? "/en" : ""}/preview/${variant}`,
      );
      await page.waitForTimeout(1400);
    }
    await context.close();
    await video.saveAs(path.join(output, "recordings", `${name}.webm`));
    recordManifest.push({
      ...spec,
      file: `recordings/${name}.webm`,
      method: "Playwright real browser video, no synthetic frame timing",
    });
    console.log("Recorded", name);
  }
  await fs.writeFile(
    path.join(output, "evidence/recordings.json"),
    JSON.stringify(recordManifest, null, 2),
  );
} finally {
  await browser.close();
}
