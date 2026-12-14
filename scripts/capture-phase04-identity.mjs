import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const out='../ruba-law-phase-04-final-visual-review/screenshots/identity';await mkdir(out,{recursive:true});const browser=await chromium.launch({channel:'chrome'}),rows=[];
for(const locale of ['ar','en'])for(const width of [390,1440]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:1000}});await page.addInitScript(()=>sessionStorage.setItem('ruba:intro:seen','1'));
 const base='http://127.0.0.1:3000'+(locale==='en'?'/en':'');
 for(const [state,route] of [['hero','/'],['solid','/the-firm']]){await page.goto(base+route);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(850);await page.locator('.site-header').screenshot({path:`${out}/${locale}-${width}-${state}.png`});}
 await page.locator('.menu-trigger').click();await page.waitForTimeout(650);await page.screenshot({path:`${out}/${locale}-${width}-menu.png`});
 rows.push({locale,width,brandName:await page.locator('.brand').getAttribute('aria-label'),menuSymbolCount:await page.locator('.menu-brand-symbol img').count()});await page.close();
}await browser.close();await writeFile(out+'/results.json',JSON.stringify(rows,null,2));console.log(rows);
