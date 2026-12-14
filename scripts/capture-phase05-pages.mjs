import { chromium } from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('../ruba-law-phase-05-production-readiness');
export const slugs=['','the-firm','about','practice-area','practice-area/corporate','practice-area/legal-advice','practice-area/contracts','practice-area/litigation','practice-area/documentation-registration','practice-area/enforcement','practice-area/committees','contact','privacy','terms'];
const pass=process.env.REVIEW_PASS||'final',dir=pass==='final'?`${out}/screenshots`:`${out}/refinements/${pass}`;await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome'}),rows=[];
for(const locale of ['ar','en'])for(const width of(pass==='final'?[390,768,1440]:[390,1440]))for(const slug of slugs){
 const page=await browser.newPage({viewport:{width,height:width===390?844:1000},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>sessionStorage.setItem('ruba:intro:seen','1'));
 const route=(locale==='en'?'/en':'')+(slug?'/'+slug:'')||'/';const response=await page.goto('http://127.0.0.1:3000'+route);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(300);
 const id=slug.replaceAll('/','--')||'home';await page.screenshot({path:`${dir}/${locale}-${width}-${id}.png`,fullPage:true});
 if(!slug)await page.screenshot({path:`${dir}/${locale}-${width}-home-hero.png`});
 rows.push({locale,width,route,status:response.status(),errors,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,dir:document.documentElement.dir,h1:document.querySelector('h1')?.textContent,headingFont:getComputedStyle(document.querySelector('h1')).fontFamily,headingOverflow:Array.from(document.querySelectorAll('h1,h2,h3')).some(e=>e.scrollWidth>e.clientWidth+1)}))});await page.close();
}
if(pass==='final'){
 await mkdir(`${out}/screenshots/states`,{recursive:true});
 for(const locale of ['ar','en'])for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:width===390?844:1000}});
  await page.addInitScript(()=>sessionStorage.setItem('ruba:intro:seen','1'));
  await page.goto('http://127.0.0.1:3000'+(locale==='en'?'/en':'')+'/missing-ruba-page');await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:`${out}/screenshots/states/${locale}-${width}-404.png`,fullPage:true});await page.close();
 }
}
await browser.close();await writeFile(`${out}/evidence/${pass}-matrix.json`,JSON.stringify(rows,null,2));console.log({pass,cases:rows.length,problems:rows.filter(r=>r.errors.length||r.overflow||r.headingOverflow||r.status!==200)});
