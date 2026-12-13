import { chromium, firefox, webkit } from '@playwright/test';
import path from 'node:path';
import {mkdir,writeFile} from 'node:fs/promises';
const dir=path.resolve('../ruba-law-phase-02-homepage-review/screenshots/cross-browser');await mkdir(dir,{recursive:true});const rows=[];
for(const [name,type] of Object.entries({firefox,webkit,chromium})){
 const browser=await type.launch(name==='chromium'?{channel:'chrome'}:{});
 for(const locale of ['ar','en'])for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:width===390?844:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000'+(locale==='en'?'/en':'/'));await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);
  if(name!=='chromium')await page.screenshot({path:`${dir}/${name}-${locale}-${width}-hero.png`});
  await page.locator('.site-footer').scrollIntoViewIfNeeded();await page.locator('.site-footer').screenshot({path:`${dir}/${name}-${locale}-${width}-footer.png`});
  rows.push({browser:name,locale,width,errors,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});await page.close();
 }await browser.close();
}await writeFile(dir+'/results.json',JSON.stringify(rows,null,2));console.log(rows);
