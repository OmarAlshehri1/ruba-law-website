import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { serviceIds } from "../../src/content/site";
import { internalPageIds, pagePath, primaryNavIds, primaryNavLabels } from "../../src/lib/pages";
// Content checks exercise the returning-session website; fresh-entry behaviour
// is covered independently by intro.spec.ts without this session marker.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ruba:intro:seen", "1"));
});
for(const locale of ["ar","en"] as const) for(const id of internalPageIds){
  test(`${locale} ${id}: page, metadata, accessible content and equivalent language`,async({page})=>{
    const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));
    page.on("console",message=>{if(message.type()==="warning"&&message.text().includes("GSAP"))errors.push(message.text());});
    const route=pagePath(locale,id),other=locale==="ar"?"en":"ar";
    const response=await page.goto(route);expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await page.evaluate(()=>document.fonts.ready);
    await expect(page.locator("html")).toHaveAttribute("lang",locale);await expect(page.locator("html")).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");
    await expect(page.locator("h1")).toHaveCount(1);await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",`https://ruba-law.com${route}`);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute("href",`https://ruba-law.com${pagePath("ar",id)}`);
    await expect(page.locator(".language-switch")).toHaveAttribute("href",pagePath(other,id));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    if(locale==="ar"){
      expect(await page.locator("h1").evaluate(e=>getComputedStyle(e).fontFamily)).toContain("Almarai");
      expect(await page.evaluate(()=>Array.from(document.fonts).filter(f=>f.family.includes("Almarai")&&f.status==="loaded").length)).toBeGreaterThan(0);
    }
    for(const heading of await page.locator("h1,h2,h3").all())expect(await heading.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);
    const axe=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();expect(axe.violations,JSON.stringify(axe.violations)).toEqual([]);
    await page.locator(".language-switch").click();await expect(page).toHaveURL(pagePath(other,id));
    await expect(page.locator("html")).toHaveAttribute("lang",other);await expect(page.locator("h1")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
test("internal page navigation, scope links and active states",async({page})=>{
  await page.goto("/en/the-firm");await expect(page.locator('.desktop-nav a[aria-current="page"]')).toHaveAttribute("href","/en/the-firm");
  if(await page.locator('.desktop-nav a[href="/en/practice-area"]').isVisible()) await page.locator('.desktop-nav a[href="/en/practice-area"]').click();
  else { await page.locator(".menu-trigger").click(); await page.locator('.menu-content a[href="/en/practice-area"]').click(); }await expect(page.locator(".practice-entry")).toHaveCount(7);
  await page.locator('.practice-entry a[href="/en/practice-area/corporate"]').click();await expect(page.locator(".scope-list li")).toHaveCount(4);
  await expect(page.locator('.desktop-nav a[aria-current="page"]')).toHaveAttribute("href","/en/practice-area");
  await page.locator('.footer-meta a[href="/en/privacy"]').click();await expect(page.locator(".draft-note")).toHaveCount(0);
  await expect(page.locator(".legal-section")).toHaveCount(4);
});
test("localized missing pages return actual 404 status",async({page})=>{
 for(const locale of ["ar","en"] as const){const response=await page.goto(locale==="ar"?"/missing-ruba-page":"/en/missing-ruba-page");expect(response?.status()).toBe(404);await expect(page.locator("h1")).toHaveText(locale==="ar"?"الصفحة غير موجودة":"Page not found");await expect(page.locator("html")).toHaveAttribute("lang",locale);}
});
test("internal pages remain readable with JavaScript disabled",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 for(const route of ["/the-firm","/en/practice-area","/practice-area/contracts","/en/privacy"]){await page.goto('http://127.0.0.1:3000'+route);await expect(page.locator("h1")).toBeVisible();await expect(page.locator("main")).toContainText(/\S/);}
 await context.close();
});
test("internal motion respects live reduced-motion changes and releases between pages",async({page})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/en/practice-area");await page.emulateMedia({reducedMotion:"reduce"});await expect(page.locator(".motion-scene")).toHaveAttribute("data-motion","reduced");
 for(const plane of await page.locator("[data-internal-plane]").all())expect(await plane.evaluate(e=>getComputedStyle(e).transform)).toBe("none");
 await page.emulateMedia({reducedMotion:"no-preference"});await expect(page.locator(".motion-scene")).toHaveAttribute("data-motion","ready");
 await page.goto("/about");await page.goto("/en/contact");expect(errors).toEqual([]);
});
test("all internal pages fit a 360px viewport without clipped headings",async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:360,height:844});
  for(const locale of ["ar","en"] as const) for(const id of internalPageIds){
    await page.goto(pagePath(locale,id));await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${locale}/${id}`).toBe(true);
    for(const heading of await page.locator("h1,h2,h3").all())expect(await heading.evaluate(e=>e.scrollWidth<=e.clientWidth+1),`${locale}/${id}`).toBe(true);
  }
});

test("desktop navigation fits laptop widths and the mobile menu releases on resize", async ({ page }) => {
  for (const locale of ["ar", "en"] as const) {
    await page.goto(pagePath(locale, "services"));
    for (const width of [1024, 1280, 1366, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(page.locator(".desktop-nav")).toBeVisible();
      await expect(page.locator(".menu-trigger")).toBeHidden();
      await expect(page.locator(".header-contact")).toBeVisible();
      const ordered = await page.locator(".practice-entry").evaluateAll(cards =>
        cards.map(card => Math.round(card.getBoundingClientRect().width)));
      expect(new Set(ordered).size).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".desktop-nav")).toBeHidden();
    await page.locator(".menu-trigger").click();
    await expect(page.locator("#main-menu")).toBeVisible();
    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(page.locator("#main-menu")).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).not.toBe("hidden");
    await expect(page.locator(".practice-jump")).toHaveCount(0);
  }
});

test("practice listing renders the same visible scope items as each detail page", async ({ page }) => {
  for (const locale of ["ar", "en"] as const) {
    await page.goto(pagePath(locale, "services"));
    const allScopes = new Map<string, string[]>();
    for (const id of serviceIds) {
      const card = page.locator(`#practice-${id}`);
      const items = card.locator(".practice-card-scopes li");
      const scopes = await items.allTextContents();
      expect(scopes.length).toBeGreaterThanOrEqual(3);
      expect(scopes.length).toBeLessThanOrEqual(6);
      for (const item of await items.all()) await expect(item).toBeVisible();
      await expect(card.locator("a")).toHaveAttribute("href", pagePath(locale, id));
      allScopes.set(id, scopes);
    }
    for (const id of serviceIds) {
      await page.goto(pagePath(locale, id));
      expect(await page.locator(".scope-list li h2").allTextContents()).toEqual(allScopes.get(id));
    }
  }
});

test("primary navigation and footer include all five destinations with localized labels", async ({ page }) => {
  for (const locale of ["ar", "en"] as const) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await page.goto(pagePath(locale, "home"));
    const names = primaryNavIds.map(id => primaryNavLabels[locale][id]);
    for (const selector of [".desktop-nav", ".footer-primary"]) {
      const links = page.locator(`${selector} a`);
      await expect(links).toHaveText(names);
      for (const [index, id] of primaryNavIds.entries()) {
        await expect(links.nth(index)).toHaveAttribute("href", pagePath(locale, id));
      }
      await expect(page.locator(`${selector} a[aria-current="page"]`)).toHaveAttribute("href", pagePath(locale, "home"));
    }
    await expect(page.locator(".footer-phone")).toHaveAttribute("href", "tel:+966535553403");
    await expect(page.locator(".footer-whatsapp")).toHaveAttribute("href", "https://api.whatsapp.com/send?phone=966535553403");
    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(page.locator(".desktop-nav")).toBeHidden();
      await page.locator(".menu-trigger").click();
      await expect(page.locator(".menu-content nav a")).toHaveText(names);
      await page.keyboard.press("Escape");
      await expect(page.locator("#main-menu")).not.toBeVisible();
    }
  }
});

test("team moves into the firm page and enquiry opens a WhatsApp draft", async ({ page }) => {
  for (const locale of ["ar", "en"] as const) {
    await page.goto(pagePath(locale, "home"));
    await expect(page.locator("#people")).toHaveCount(0);
    await page.goto(pagePath(locale, "firm"));
    await expect(page.locator("#people .team-profile")).toHaveCount(3);
    await page.goto(locale === "ar" ? "/about" : "/en/about");
    await expect(page).toHaveURL(pagePath(locale, "firm") + "#people");
    await expect(page.locator("#people .team-profile")).toHaveCount(3);
    await page.goto(pagePath(locale, "contact"));
    await page.locator('[name="name"]').fill("Test enquiry");
    await page.locator('[name="phone"]').fill("0500000000");
    await page.locator('[name="message"]').fill("Test message");
    await page.route("https://api.whatsapp.com/**", route => route.fulfill({ status: 200, body: "draft intercepted" }));
    const request = page.waitForRequest(req => req.url().startsWith("https://api.whatsapp.com/send"));
    await page.locator(".contact-enquiry button").click();
    const url = new URL((await request).url());
    expect(url.searchParams.get("phone")).toBe("966535553403");
    expect(url.searchParams.get("text")).toContain("Test message");
  }
});

test("final bilingual refinement: team ordering, official destinations, full heroes and footer mark", async ({ page }) => {
  for (const locale of ["ar", "en"] as const) {
    await page.goto(pagePath(locale, "home"));
    await expect(page.locator(".hero-b a")).toHaveCount(0);
    await expect(page.locator(".hero-topline")).toHaveCount(0);
    await expect(page.locator("#approach-title")).toHaveText(locale === "ar" ? "قيم الشركة" : "Our values");
    await expect(page.locator(".authorities-grid li")).toHaveCount(6);
    const logos = page.locator(".authorities-grid img");
    await expect(logos).toHaveCount(6);
    for (const logo of await logos.all()) {
      await logo.scrollIntoViewIfNeeded();
      await expect.poll(() => logo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(logo).toHaveAttribute("alt", /.+/);
    }
    await expect(page.locator(".footer-mark")).toBeVisible();
    await page.locator(".footer-mark").scrollIntoViewIfNeeded();
    await expect(page.locator(".footer-mark")).toHaveAttribute("data-revealed", "true");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(() => page.locator(".footer-mark-face").evaluate(el => getComputedStyle(el).opacity)).toBe("1");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(pagePath(locale, "firm"));
    await expect(page.locator(".firm-editorial + #people")).toBeVisible();
    await expect(page.locator("#people .team-profile")).toHaveCount(3);
    await expect(page.locator(".official-authorities, .firm-principles, .firm-purpose, .firm-working")).toHaveCount(0);
    await expect(page.locator(".internal-image-hero img")).toBeVisible();
    await expect(page.locator('a[href="/about"],a[href="/en/about"]')).toHaveCount(0);
  }
});
