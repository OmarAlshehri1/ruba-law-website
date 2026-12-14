import {firefox,webkit} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('../ruba-law-phase-04-final-visual-review/screenshots/cross-browser');await mkdir(out,{recursive:true});const rows=[];
for(const [name,type] of Object.entries({firefox,webkit})){
 const browser=await type.launch();
 for(const [locale,width,slug] of [['ar',390,''],['ar',1440,'about'],['en',768,'practice-area/contracts']]){
  const page=await browser.newPage({viewport:{width,height:width===390?844:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const route=(locale==='en'?'/en':'')+(slug?'/'+slug:'')||'/';await page.addInitScript(()=>sessionStorage.setItem('ruba:intro:seen','1'));await page.goto('http://127.0.0.1:3000'+route);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);await page.screenshot({path:`${out}/${name}-${locale}-${width}-${slug.replaceAll('/','--')||'home'}.png`,fullPage:!!slug});rows.push({browser:name,route,width,errors,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});await page.close();
 }await browser.close();
}await writeFile(out+'/results.json',JSON.stringify(rows,null,2));console.log(rows);
