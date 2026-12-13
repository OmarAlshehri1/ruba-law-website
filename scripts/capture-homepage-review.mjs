import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const output = path.resolve('../ruba-law-phase-02-homepage-review');
const pass = process.env.REVIEW_PASS || 'final';
const dir = `${output}/${pass === 'final' ? 'screenshots' : `comparisons/${pass}`}`;
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const matrix = [];
for (const locale of ['ar','en']) for (const width of (pass === 'final' ? [360,390,430,768,1024,1280,1440,1920] : [390,768,1440])) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 1000 }, deviceScaleFactor: 1, isMobile: width < 768, hasTouch: width < 768 });
  const page = await context.newPage(); const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  await page.goto(`http://127.0.0.1:3000${locale === 'en' ? '/en' : '/'}`);
  await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(1400);
  await page.screenshot({path:`${dir}/${locale}-${width}-hero.png`});
  await page.screenshot({path:`${dir}/${locale}-${width}-full.png`,fullPage:true});
  if ([390,1440].includes(width)) for (const section of ['about','services','approach','people','contact']) {
    await page.locator(`#${section}`).scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
    await page.locator(`#${section}`).screenshot({path:`${dir}/${locale}-${width}-${section}.png`});
  }
  if (pass === 'final' && [390,1440].includes(width)) {
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await page.waitForTimeout(400);
    await page.screenshot({path:`${dir}/${locale}-${width}-reduced.png`});
  }
  matrix.push({locale,width,errors,...await page.evaluate(()=>({overflow: document.documentElement.scrollWidth > innerWidth, direction: document.documentElement.dir, image: document.querySelector('.cinematic-image img')?.currentSrc, height:document.querySelector('[data-hero]').getBoundingClientRect().height}))});
  await context.close();
}
await writeFile(`${output}/evidence/${pass}-matrix.json`,JSON.stringify(matrix,null,2));
await browser.close();
console.log(JSON.stringify({pass,cases:matrix.length,errors:matrix.filter(x=>x.overflow||x.errors.length)}));
