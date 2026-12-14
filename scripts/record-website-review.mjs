import {chromium} from '@playwright/test';
import path from 'node:path';
import {mkdir,writeFile} from 'node:fs/promises';
const out=path.resolve('../ruba-law-phase-03-complete-website-review'),pass=process.env.REVIEW_PASS||'final',dir=pass==='final'?`${out}/recordings`:`${out}/refinements/${pass}`;await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome'}),rows=[];
for(const locale of ['ar','en'])for(const width of [1440,390]){
 const viewport={width,height:width===390?844:1000},context=await browser.newContext({viewport,isMobile:width===390,hasTouch:width===390,recordVideo:{dir:`${dir}/raw`,size:viewport}}),page=await context.newPage(),errors=[],events=[];page.on('pageerror',e=>errors.push(e.message));
 const prefix=locale==='en'?'/en':'';
 await page.goto('http://127.0.0.1:3000'+(prefix||'/'));await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(900);
 const start=Date.now();const mark=action=>events.push({seconds:(Date.now()-start)/1000,action});
 mark('menu open');await page.locator('.menu-trigger').click();await page.waitForTimeout(1200);await page.screenshot({path:`${dir}/${locale}-${width}-menu.png`});
 mark('firm navigation');await page.locator(`.menu-content a[href="${prefix}/the-firm"]`).click();await page.waitForTimeout(700);
 for(const slug of ['the-firm','practice-area','practice-area/corporate','practice-area/legal-advice','practice-area/contracts','about','contact','privacy','terms']){
  mark(slug);await page.goto('http://127.0.0.1:3000'+prefix+'/'+slug);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);
  const height=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);for(let i=1;i<=8;i++){await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),height*i/8);await page.waitForTimeout(90);}await page.waitForTimeout(400);
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(350);
  if(slug==='practice-area'){await page.locator('.practice-jump a').last().click();await page.waitForTimeout(900);await page.screenshot({path:`${dir}/${locale}-${width}-practice-anchor.png`});}
  if(slug==='privacy'){await page.locator('.legal-document aside nav a').nth(2).click();await page.waitForTimeout(700);await page.screenshot({path:`${dir}/${locale}-${width}-legal-anchor.png`});}
 }
 if(width===1440){mark('resize');await page.setViewportSize({width:768,height:1000});await page.waitForTimeout(500);await page.setViewportSize(viewport);}
 mark('equivalent language switch');await page.locator('.language-switch').click();await page.waitForTimeout(800);
 rows.push({locale,width,errors,events,url:page.url(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});const video=page.video();await context.close();await video.saveAs(`${dir}/${locale}-${width}-website.webm`);
}await browser.close();await writeFile(`${out}/evidence/${pass}-browsing.json`,JSON.stringify(rows,null,2));console.log(rows.map(({events,...r})=>r));
