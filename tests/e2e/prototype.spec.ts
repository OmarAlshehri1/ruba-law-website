import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
declare global {
  interface Window {
    rubaLayoutShift: number;
  }
}
for (const locale of ["ar", "en"] as const)
  for (const variant of ["a", "b"] as const) {
    const path = `${locale === "en" ? "/en" : ""}/preview/${variant}`;
    test(`${locale} ${variant}: localized SSR, visible scopes and indexing protection`, async ({
      page,
    }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(response?.headers()["x-robots-tag"]).toContain("noindex");
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("html")).toHaveAttribute(
        "dir",
        locale === "ar" ? "rtl" : "ltr",
      );
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /noindex/,
      );
      await expect(page.locator("h1")).toBeVisible();
      const panels = page.locator("[data-service-panel]");
      await expect(panels).toHaveCount(7);
      for (const panel of await panels.all()) {
        await panel.scrollIntoViewIfNeeded();
        await expect(panel.locator("h3")).toBeVisible();
        await expect(panel.locator(".service-content p")).toBeVisible();
        expect(
          await panel
            .locator(".service-content p")
            .evaluate((e) => getComputedStyle(e).opacity),
        ).toBe("1");
        await panel.locator("[data-service-trigger]").click();
        await expect(panel.locator("[data-service-trigger]")).toHaveAttribute(
          "aria-pressed",
          "true",
        );
        await expect(panel.locator(".service-content p")).toBeVisible();
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(page.locator('.site-header a[href*="preview"]')).toHaveCount(
        2,
      ); // Brand + equivalent language only, no experiment navigation.
    });
  }
test("equivalent-page language switch preserves B and returns to Arabic", async ({
  page,
}) => {
  await page.goto("/preview/b");
  await page.locator(".language-switch").click();
  await expect(page).toHaveURL("/en/preview/b");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page.locator(".language-switch").click();
  await expect(page).toHaveURL("/preview/b");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});
test("menu keyboard focus is trapped, Escape restores trigger, anchor closes", async ({
  page,
}) => {
  await page.goto("/en");
  const trigger = page.getByRole("button", { name: "Menu", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const close = dialog.getByRole("button", { name: /Close/ });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  expect(
    await page.evaluate(() =>
      Boolean(document.activeElement?.closest("dialog")),
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: /Our practice/ }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#services$/);
  expect(
    await page.evaluate(() => document.documentElement.style.overflow),
  ).not.toBe("hidden");
});
test("service controls work from keyboard without revealing hidden text", async ({
  page,
}) => {
  await page.goto("/en");
  const button = page.locator("[data-service-trigger]").first();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Space");
  await expect(button).toHaveAttribute("aria-pressed", "false");
});
test("reduced motion is honored at load and after preference changes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/preview/a");
  await expect(page.locator(".motion-scene")).toHaveAttribute(
    "data-motion",
    "reduced",
  );
  await page.locator("#services").scrollIntoViewIfNeeded();
  expect(
    await page
      .locator(".portal-front")
      .evaluate((e) => getComputedStyle(e).transform),
  ).toBe("none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".motion-scene")).toHaveAttribute(
    "data-motion",
    "ready",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".motion-scene")).toHaveAttribute(
    "data-motion",
    "reduced",
  );
  const button = page.locator("[data-service-trigger]").first();
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
});
test("no JavaScript: headings and every essential summary remain readable", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3000/");
  await expect(page.locator("h1")).toBeVisible();
  for (const p of await page.locator(".service-content p").all()) {
    await p.scrollIntoViewIfNeeded();
    await expect(p).toBeVisible();
  }
  await context.close();
});
test("viewport matrix has no horizontal overflow or clipped text", async ({
  page,
}) => {
  for (const width of [1440, 1280, 768, 390, 360])
    for (const path of [
      "/preview/a",
      "/preview/b",
      "/en/preview/a",
      "/en/preview/b",
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} at ${width}`,
      ).toBe(true);
      for (const heading of await page
        .locator("h1,.service-content h3")
        .all()) {
        expect(
          await heading.evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
          `${path} heading at ${width}`,
        ).toBe(true);
      }
    }
});
test("navigation releases motion lifecycle and produces no browser errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "warning" && m.text().includes("GSAP"))
      errors.push(m.text());
  });
  for (const path of [
    "/preview/a",
    "/preview/b",
    "/en/preview/a",
    "/preview/a",
  ]) {
    await page.goto(path);
    await expect(page.locator(".motion-scene")).toHaveAttribute(
      "data-motion",
      /ready|reduced/,
    );
    await page.locator("#services").scrollIntoViewIfNeeded();
    await page
      .getByRole("button", { name: /Animate architectural|تحريك التكوين/ })
      .first()
      .click();
  }
  expect(errors).toEqual([]);
});
test("basic accessibility: both locales and both heroes", async ({ page }) => {
  for (const path of [
    "/preview/a",
    "/preview/b",
    "/en/preview/a",
    "/en/preview/b",
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      result.violations,
      JSON.stringify(result.violations, null, 2),
    ).toEqual([]);
  }
});
test("unknown preview variants return 404 and robots disallows crawling", async ({
  request,
}) => {
  expect((await request.get("/preview/c")).status()).toBe(404);
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
});
test("geometric motion responds to scroll and service activation without moving content", async ({
  page,
}) => {
  await page.goto("/en/preview/a");
  await page.waitForTimeout(1500);
  const plane = page.locator(".portal-front");
  const initial = await plane.evaluate((e) => getComputedStyle(e).transform);
  await page.evaluate(() => window.scrollTo({ top: 480, behavior: "instant" }));
  await page.waitForTimeout(1300);
  expect(await plane.evaluate((e) => getComputedStyle(e).transform)).not.toBe(
    initial,
  );
  // A rapid return can leave scrubbed geometry between positions. Both headline
  // surfaces must remain opaque while the timeline catches up.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  for (const line of await page.locator(".hero-a h1 > span").all()) {
    expect(
      await line.evaluate((e) => getComputedStyle(e).backgroundColor),
    ).not.toBe("rgba(0, 0, 0, 0)");
  }
  const panel = page.locator("[data-service-panel]").first();
  await panel.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const contentBefore = await panel.locator(".service-content").boundingBox();
  const widthBefore = await panel
    .locator(".panel-art")
    .evaluate((e) => e.getBoundingClientRect().width);
  await panel.locator("[data-service-trigger]").click();
  await page.waitForTimeout(900);
  expect(
    await panel
      .locator(".panel-art")
      .evaluate((e) => e.getBoundingClientRect().width),
  ).toBeGreaterThan(widthBefore);
  const contentAfter = await panel.locator(".service-content").boundingBox();
  expect(contentAfter?.width).toBe(contentBefore?.width);
  expect(contentAfter?.height).toBe(contentBefore?.height);
  expect(contentAfter?.y).toBe(contentBefore?.y);
});
test("initial rendering stays within the proposed layout-shift budget", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.rubaLayoutShift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const shift = entry as PerformanceEntry & {
          hadRecentInput: boolean;
          value: number;
        };
        if (!shift.hadRecentInput) window.rubaLayoutShift += shift.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  for (const path of ["/preview/a", "/en/preview/b"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(700);
    expect(
      await page.evaluate(() => window.rubaLayoutShift),
      path,
    ).toBeLessThanOrEqual(0.1);
  }
});

test("owner-selected Hero B is the bilingual default with responsive client imagery", async ({
  page,
}) => {
  for (const [route, locale] of [
    ["/", "ar"],
    ["/en", "en"],
  ]) {
    await page.goto(route);
    await expect(page.locator("[data-hero]")).toHaveAttribute(
      "data-variant",
      "b",
    );
    await expect(page.locator("html")).toHaveAttribute(
      "dir",
      locale === "ar" ? "rtl" : "ltr",
    );
    const image = page.locator(".cinematic-image img");
    await expect(image).toBeVisible();
    expect(
      await image.evaluate(
        (element) => (element as HTMLImageElement).currentSrc,
      ),
    ).toContain("/concepts/cinematic-library/ruba-library-");
    expect(
      await image.evaluate((element) => getComputedStyle(element).filter),
    ).toBe("none");
    expect(
      await page.locator(".cinematic-frame").evaluate((element) => {
        const r = element.getBoundingClientRect();
        return r.width / r.height;
      }),
    ).toBeCloseTo(7288 / 4088, 2);
    await expect(page.locator(".cinematic-frame figcaption")).toBeVisible();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".motion-scene")).toHaveAttribute(
      "data-motion",
      "reduced",
    );
    expect(
      await page
        .locator("[data-cinematic-image]")
        .evaluate((element) => getComputedStyle(element).transform),
    ).toBe("none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.locator(".language-switch").click();
    await expect(page).toHaveURL(
      locale === "ar" ? "/en" : "http://127.0.0.1:3000/",
    );
    await expect(page.locator("[data-hero]")).toHaveAttribute(
      "data-variant",
      "b",
    );
  }
  await page.goto("/preview/a");
  await expect(page.locator("[data-hero]")).toHaveAttribute(
    "data-variant",
    "a",
  );
});
