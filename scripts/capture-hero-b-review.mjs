import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
const output = path.resolve("../ruba-law-phase-01b-visual-review");
for (const folder of ["screenshots", "recordings", "evidence"])
  await fs.mkdir(path.join(output, folder), { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const matrix = [];
try {
  for (const locale of ["ar", "en"])
    for (const [width, height] of [
      [1440, 1000],
      [1280, 900],
      [768, 1024],
      [390, 844],
      [360, 800],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: width < 768,
        hasTouch: width < 768,
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const url = `http://127.0.0.1:3000${locale === "en" ? "/en" : "/"}`;
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1100);
      const name = `${locale}-hero-b-${width}`;
      await page.screenshot({
        path: path.join(output, "screenshots", `${name}-hero.png`),
      });
      await page.screenshot({
        path: path.join(output, "screenshots", `${name}-full.png`),
        fullPage: true,
      });
      matrix.push({
        locale,
        width,
        height,
        url,
        errors,
        ...(await page.evaluate(() => {
          const image = document.querySelector(".cinematic-image img");
          const frame = document
            .querySelector(".cinematic-frame")
            .getBoundingClientRect();
          return {
            lang: document.documentElement.lang,
            dir: document.documentElement.dir,
            scrollWidth: document.documentElement.scrollWidth,
            imageSrc: image.currentSrc,
            naturalWidth: image.naturalWidth,
            naturalHeight: image.naturalHeight,
            filter: getComputedStyle(image).filter,
            frameWidth: frame.width,
            frameHeight: frame.height,
            variant: document.querySelector("[data-hero]").dataset.variant,
            missingImages: [...document.images]
              .filter((i) => !i.complete || !i.naturalWidth)
              .map((i) => i.src),
          };
        })),
      });
      if ([1440, 390].includes(width)) {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.waitForTimeout(300);
        await page.screenshot({
          path: path.join(output, "screenshots", `${name}-reduced.png`),
        });
      }
      await page.close();
      console.log("Captured", name);
    }
  await fs.writeFile(
    path.join(output, "evidence/visual-matrix.json"),
    JSON.stringify(matrix, null, 2),
  );
  for (const [locale, width, height] of [
    ["ar", 1440, 1000],
    ["en", 390, 844],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      isMobile: width < 768,
      hasTouch: width < 768,
      recordVideo: {
        dir: path.join(output, "recordings"),
        size: { width, height },
      },
    });
    const page = await context.newPage(),
      video = page.video();
    await page.goto(`http://127.0.0.1:3000${locale === "en" ? "/en" : "/"}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);
    if (width > 768) {
      await page.mouse.move(1100, 500, { steps: 30 });
      await page.waitForTimeout(500);
      await page.mouse.move(300, 650, { steps: 30 });
      await page.waitForTimeout(600);
    }
    await page
      .getByRole("button", {
        name: locale === "ar" ? "القائمة" : "Menu",
        exact: true,
      })
      .click();
    await page.waitForTimeout(950);
    await page
      .getByRole("dialog")
      .getByRole("button", { name: locale === "ar" ? /إغلاق/ : /Close/ })
      .click();
    await page.waitForTimeout(500);
    const target = await page
      .locator("#services")
      .evaluate((e) => e.getBoundingClientRect().top + scrollY);
    for (let y = 0; y < target; y += 100) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        y,
      );
      await page.waitForTimeout(80);
    }
    const panel = page.locator("[data-service-panel]").first();
    await panel.evaluate((e) =>
      window.scrollTo({
        top: e.getBoundingClientRect().top + scrollY - 110,
        behavior: "smooth",
      }),
    );
    await page.waitForTimeout(700);
    await panel.locator("[data-service-trigger]").click();
    await page.waitForTimeout(1100);
    await page.locator(".next-chapter").evaluate((e) =>
      window.scrollTo({
        top: e.getBoundingClientRect().top + scrollY - 100,
        behavior: "smooth",
      }),
    );
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(1200);
    await page.locator(".language-switch").click();
    await page.waitForTimeout(1500);
    await context.close();
    await video.saveAs(
      path.join(
        output,
        "recordings",
        `${locale}-hero-b-${width}-browsing.webm`,
      ),
    );
    console.log("Recorded", locale, width);
  }
} finally {
  await browser.close();
}
