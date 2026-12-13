import { chromium } from '@playwright/test';
import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
const out=path.resolve('../ruba-law-phase-02-homepage-review');
const pass=process.env.REVIEW_PASS || 'final';
const dir=pass==='final'?`${out}/recordings`:`${out}/comparisons/${pass}`;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
const findings=[];
for(const locale of ['ar','en']) for(const width of [1440,390]) {
 const viewport={width,height:width<768?844:1000};
 const context=await browser.newContext({viewport,isMobile:width<768,hasTouch:width<768,recordVideo:{dir:`${dir}/raw`,size:viewport}});
 const page=await context.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:3000${locale==='ar'?'/':'/en'}`);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);
 await page.locator('.menu-trigger').click();await page.waitForTimeout(1900);
 await page.screenshot({path:`${dir}/${locale}-${width}-menu.png`});
 await page.locator('.menu-close').click();await page.waitForTimeout(600);
 for (const selector of ['#about','#services','[data-service-panel]:nth-child(4)','#approach','#people','#contact','.site-footer']) {
   const target=await page.locator(selector).evaluate(el=>el.getBoundingClientRect().top+scrollY-85);
   const start=await page.evaluate(()=>scrollY);
   for(let step=1;step<=12;step++){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),start+(target-start)*step/12);await page.waitForTimeout(60);}
   await page.waitForTimeout(1400);
 }
 await page.waitForTimeout(650);
 await page.locator('[data-service-panel]').nth(1).scrollIntoViewIfNeeded();await page.waitForTimeout(900);
 const button=page.locator('[data-service-trigger]').nth(1);
 if(width<768)await button.tap();else await button.click();await page.waitForTimeout(900);
 await button.focus();await page.keyboard.press('Space');await page.waitForTimeout(700);
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(1300);
 await page.screenshot({path:`${dir}/${locale}-${width}-reverse.png`});
 if(width===1440){await page.setViewportSize({width:768,height:1000});await page.waitForTimeout(700);await page.setViewportSize(viewport);await page.waitForTimeout(700);}
 await page.locator('.language-switch').click();await page.waitForTimeout(1100);
 findings.push({locale,width,errors,language:await page.locator('html').getAttribute('lang'),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});
 const video=page.video();await context.close();await video.saveAs(`${dir}/${locale}-${width}-homepage.webm`);
}
await browser.close();await writeFile(`${out}/evidence/${pass}-browsing.json`,JSON.stringify(findings,null,2));console.log(findings);
