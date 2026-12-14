import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('../ruba-law-phase-04-final-visual-review'),pass=process.env.REVIEW_PASS||'final',dir=pass==='final'?`${out}/recordings`:`${out}/refinements/${pass}`;await mkdir(dir,{recursive:true});const browser=await chromium.launch({channel:'chrome'}),rows=[];
const cases=process.env.INTRO_ENTRY?[{locale:'en',width:390,route:process.env.INTRO_ENTRY,suffix:'-internal'}]:['ar','en'].flatMap(locale=>[1440,390].map(width=>({locale,width,route:locale==='ar'?'/':'/en',suffix:''})));
for(const {locale,width,route,suffix} of cases){
 const tag=`${locale}-${width}${suffix}`;
 const viewport={width,height:width===390?844:1000},context=await browser.newContext({viewport,deviceScaleFactor:1,isMobile:width===390,hasTouch:width===390,recordVideo:{dir:`${dir}/raw`,size:viewport}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const response=await page.goto(`http://127.0.0.1:3000${route}`,{waitUntil:'commit'});await page.waitForFunction(()=>document.documentElement.dataset.brandIntro==='active');const stages=[];
 for(const seconds of [.15,.6,1.15,1.7,2.25,2.8]){
  const delay=await page.evaluate(target=>{const start=performance.getEntriesByName('ruba-intro-start')[0].startTime;return Math.max(0,target*1000-(performance.now()-start))},seconds);await page.waitForTimeout(delay);
  const state=await page.evaluate(()=>({elapsed:performance.now()-performance.getEntriesByName('ruba-intro-start')[0].startTime,state:document.documentElement.dataset.brandIntro,open:document.getElementById('brand-intro').open}));
  await page.screenshot({path:`${dir}/${tag}-stage-${String(seconds).replace('.','_')}.png`});stages.push({seconds,...state});
 }
 await page.waitForTimeout(900);const marks=await page.evaluate(()=>performance.getEntriesByType('mark').filter(e=>e.name.startsWith('ruba-intro')).map(e=>({name:e.name,time:e.startTime})));
 const video=page.video();await context.close();await video.saveAs(`${dir}/${tag}-entrance.webm`);rows.push({locale,width,route,status:response.status(),errors,stages,marks});
}await browser.close();await writeFile(`${out}/evidence/${process.env.INTRO_ENTRY?'direct-internal':pass}-entrances.json`,JSON.stringify(rows,null,2));console.log(rows.map(({stages,marks,...row})=>row));
