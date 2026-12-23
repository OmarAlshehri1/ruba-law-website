import {test,expect} from "@playwright/test";
import {INTRO_SESSION_KEY} from "../../src/lib/brand-intro";
const intro="#brand-intro";
async function firstEntry(page: import("@playwright/test").Page,path="/") {
  await page.goto(path,{waitUntil:"commit"});
  await expect(page.locator(intro)).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-brand-intro","active");
}
for(const locale of ["ar","en"] as const)test(`${locale}: actual R drawing, immediate SSR resources and normal completion under three seconds`,async({page})=>{
 const errors:string[]=[],requests:string[]=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error"&&/hydration|did not match|server rendered/i.test(m.text()))errors.push(m.text())});page.on("request",r=>requests.push(r.url()));
 // Record the drawing in the page so a busy test runner cannot miss the active frame.
 await page.addInitScript(() => {
   document.addEventListener("animationend", event => {
     if (event.animationName === "brand-draw" &&
         event.target instanceof Element &&
         event.target.matches('.intro-outlines path[style*="1.25s"]') &&
         parseFloat(getComputedStyle(event.target).strokeDashoffset) < 1) {
       performance.mark("ruba-test-draw-complete");
     }
   });
 });
 await firstEntry(page,locale==="ar"?"/":"/en");
 await expect.poll(() => page.evaluate(() => performance.getEntriesByName("ruba-test-draw-complete").length)).toBeGreaterThan(0);
 await expect(page.locator("h1")).toHaveCount(1);await expect(page.locator(".intro-outlines path")).toHaveCount(8);await expect(page.locator(".intro-symbol text")).toHaveCount(0);
 await expect(page.locator(".intro-original")).toHaveAttribute("href","/brand/ruba-symbol.webp");
 await expect.poll(()=>requests.some(url=>url.includes("ruba-library-"))).toBe(true);
 await expect(page.locator(intro)).not.toBeVisible({timeout:3500});
 const timing=await page.evaluate(()=>({start:performance.getEntriesByName("ruba-intro-start")[0].startTime,end:performance.getEntriesByName("ruba-intro-complete")[0].startTime}));
 expect(timing.end-timing.start).toBeLessThan(3000);await expect(page.locator(intro)).toHaveAttribute("data-reason","complete");
 expect(await page.evaluate(key=>sessionStorage.getItem(key),INTRO_SESSION_KEY)).toBe("1");
 await expect(page.locator(".site-header .brand img")).toHaveAttribute("src","/brand/ruba-symbol.webp");await expect(page.locator(".brand-copy")).toHaveCount(0);
 await expect(page.locator("#main")).toBeFocused();expect(errors).toEqual([]);
});
test("one playback across internal navigation, equivalent language and refresh",async({page})=>{
 await firstEntry(page);await page.locator(".intro-skip").click();
 await page.goto("/the-firm");await expect(page.locator(intro)).not.toBeVisible();
 await page.locator(".site-header .brand").click();await expect(page).toHaveURL("/");await expect(page.locator(intro)).not.toBeVisible();await page.goto("/the-firm");
 await page.locator(".language-switch").click();await expect(page).toHaveURL("/en/the-firm");await expect(page.locator(intro)).not.toBeVisible();
 await page.reload();await expect(page.locator(intro)).not.toBeVisible();expect(await page.evaluate(()=>performance.getEntriesByName("ruba-intro-start").length)).toBe(0);
});
test("skip immediately reveals the page and releases native modality",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await firstEntry(page);await page.locator(".intro-skip").click();await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator(intro)).toHaveAttribute("data-reason","skip");
 await page.locator(".menu-trigger").click();await expect(page.locator("#main-menu")).toBeVisible();await page.keyboard.press("Escape");await expect(page.locator("#main-menu")).not.toBeVisible();
});
test("direct internal entry plays once and supports English skipping",async({page})=>{
 await firstEntry(page,"/en/practice-area/contracts");await expect(page.locator(".intro-skip")).toHaveText(/Skip introduction/);await page.locator(".intro-skip").click();
 await expect(page.locator(".scope-list")).toBeVisible();await page.locator(".language-switch").click();await expect(page).toHaveURL("/practice-area/contracts");await expect(page.locator(intro)).not.toBeVisible();
});
test("keyboard trap and Escape leave focus at the actual content",async({page})=>{
 await firstEntry(page);await expect(page.locator(".intro-skip")).toBeFocused();
 await page.keyboard.press("Tab");await expect(page.locator(".intro-skip")).toBeFocused();
 await page.keyboard.press("Shift+Tab");await expect(page.locator(".intro-skip")).toBeFocused();
 expect(await page.locator("#site-content").evaluate(e=>e.contains(document.activeElement))).toBe(false);
 await page.keyboard.press("Escape");await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator("#main")).toBeFocused();
});
test("reduced motion at entry bypasses animation without a later replay",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");await expect(page.locator(intro)).not.toBeVisible();
 expect(await page.evaluate(()=>performance.getEntriesByName("ruba-intro-start").length)).toBe(0);
 await page.emulateMedia({reducedMotion:"no-preference"});await page.reload();await expect(page.locator(intro)).not.toBeVisible();
});
test("a live reduced-motion change interrupts and cleans up the introduction",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await firstEntry(page);
 const untilReveal=await page.evaluate(()=>Math.max(0,2100-(performance.now()-performance.getEntriesByName("ruba-intro-start")[0].startTime)));await page.waitForTimeout(untilReveal);
 await page.emulateMedia({reducedMotion:"reduce"});await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator(intro)).toHaveAttribute("data-reason","reduced");
 await expect.poll(()=>page.locator("h1").evaluate(e=>getComputedStyle(e).transform)).toBe("none");
 await page.locator(".menu-trigger").click();await expect(page.locator("#main-menu")).toBeVisible();
});
test("unavailable session storage falls back to the readable website",async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(window,"sessionStorage",{get(){throw new DOMException("Blocked","SecurityError")}}));await page.goto("/");
 await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator("html")).toHaveAttribute("data-brand-intro","unavailable");await page.locator(".language-switch").click();await expect(page).toHaveURL("/en");
});
test("no JavaScript leaves the native introduction closed and content usable",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();await page.goto("http://127.0.0.1:3000/");await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator("h1")).toBeVisible();await expect(page.locator(".service-content p")).toHaveCount(7);await context.close();
});
test("refresh during the drawing does not replay or strand a modal",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await firstEntry(page);await page.reload();await expect(page.locator(intro)).not.toBeVisible();await page.locator(".menu-trigger").click();await expect(page.locator("#main-menu")).toBeVisible();
});
test("navigation during playback recovers with no replay on the destination",async({page})=>{
 await firstEntry(page);await page.goto("/contact");await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator(".direct-phone")).toBeVisible();
});
test("hidden-page interruption releases the overlay and remains completed",async({page})=>{
 await firstEntry(page);await page.evaluate(()=>{Object.defineProperty(document,"hidden",{configurable:true,value:true});document.dispatchEvent(new Event("visibilitychange"));});
 await expect(page.locator(intro)).not.toBeVisible();await expect(page.locator(intro)).toHaveAttribute("data-reason","interrupted");
});
test("a separate tab receives its own first-entry session",async({page,context})=>{
 await firstEntry(page);await page.locator(".intro-skip").click();const second=await context.newPage();await firstEntry(second,"/en");await second.locator(".intro-skip").click();await second.close();
});
test("failed hydration chunks cannot leave the visitor behind the introduction",async({page})=>{
 await page.route("**/_next/static/**/*.js",route=>route.abort());await firstEntry(page);await expect(page.locator(intro)).not.toBeVisible({timeout:3500});
 await expect(page.locator("h1")).toBeVisible();expect(await page.locator(intro).evaluate(e=>(e as HTMLDialogElement).open)).toBe(false);
});
test("slow hero resources do not extend the fixed brand experience",async({page})=>{
 await page.route("**/concepts/cinematic-library/**",async route=>{await new Promise(resolve=>setTimeout(resolve,3800));await route.continue();});
 await firstEntry(page);await expect(page.locator(intro)).not.toBeVisible({timeout:3500});
 const duration=await page.evaluate(()=>performance.getEntriesByName("ruba-intro-complete")[0].startTime-performance.getEntriesByName("ruba-intro-start")[0].startTime);expect(duration).toBeLessThan(3000);
 await expect(page.locator("h1")).toBeVisible();await page.waitForFunction(()=>document.querySelector<HTMLImageElement>(".cinematic-image img")?.complete);
});
test("background scrolling is contained during playback and restored after skip",async({page})=>{
 await firstEntry(page);await page.mouse.wheel(0,800);await page.waitForTimeout(150);expect(await page.evaluate(()=>scrollY)).toBe(0);
 await page.locator(".intro-skip").click();await expect(page.locator(intro)).not.toBeVisible();await page.mouse.move(200,300);await expect.poll(async()=>{await page.mouse.wheel(0,800);return page.evaluate(()=>scrollY);}).toBeGreaterThan(0);
});

test("independent watchdog recovers if the normal completion callback is delayed",async({page})=>{
 await page.addInitScript("const rubaNativeTimeout = window.setTimeout.bind(window); window.setTimeout = (fn, delay, ...args) => rubaNativeTimeout(fn, delay === 2600 ? 8000 : delay, ...args);");
 await firstEntry(page);await expect(page.locator(intro)).not.toBeVisible({timeout:3500});await expect(page.locator(intro)).toHaveAttribute("data-reason","watchdog");
 const duration=await page.evaluate(()=>performance.getEntriesByName("ruba-intro-complete")[0].startTime-performance.getEntriesByName("ruba-intro-start")[0].startTime);expect(duration).toBeLessThan(3000);
});
