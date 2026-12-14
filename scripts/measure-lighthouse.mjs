/** Isolated audit tool, not an application dependency. Install externally; see docs/20. */
import {createRequire} from 'node:module';import path from 'node:path';import {pathToFileURL} from 'node:url';import{mkdir,writeFile}from'node:fs/promises';
const toolRoot=process.env.RUBA_LIGHTHOUSE_TOOLS;
const chromePath=process.env.RUBA_CHROME_PATH;
if(!toolRoot||!chromePath)throw new Error('Set RUBA_LIGHTHOUSE_TOOLS to the external audit node_modules directory and RUBA_CHROME_PATH to a Chrome executable. Neither is needed for the application build.');
const {default:lighthouse}=await import(pathToFileURL(path.join(toolRoot,'lighthouse/core/index.js')));
const {default:puppeteer}=await import(pathToFileURL(createRequire(import.meta.url).resolve('puppeteer-core',{paths:[path.dirname(toolRoot)]})));
const out='../ruba-law-phase-05-production-readiness/evidence/lighthouse';await mkdir(out,{recursive:true});const rows=[];
for(const locale of ['ar','en'])for(const device of ['mobile','desktop'])for(const playback of ['first-entry','returning']){
 const browser=await puppeteer.launch({executablePath:chromePath,headless:true,args:['--no-first-run','--disable-extensions']}),page=await browser.newPage();
 if(playback==='returning')await page.evaluateOnNewDocument(()=>sessionStorage.setItem('ruba:intro:seen','1'));
 const url='http://127.0.0.1:3000'+(locale==='en'?'/en':'/'),name=`${locale}-${device}-${playback}`;
 const {lhr,report}=await lighthouse(url,{output:['json','html'],logLevel:'error'}, {extends:'lighthouse:default',settings:{onlyCategories:['performance','accessibility','best-practices','seo'],disableStorageReset:true,...(device==='desktop'?{formFactor:'desktop',screenEmulation:{mobile:false,width:1350,height:940,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1,requestLatencyMs:0,downloadThroughputKbps:0,uploadThroughputKbps:0}}:{})}},page);
 await writeFile(`${out}/${name}.json`,report[0]);await writeFile(`${out}/${name}.html`,report[1]);rows.push({locale,device,playback,fetchTime:lhr.fetchTime,version:lhr.lighthouseVersion,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index'].map(k=>[k,lhr.audits[k]?.numericValue])),warnings:lhr.runWarnings,failedAudits:Object.entries(lhr.audits).filter(([,a])=>a.score!==null&&a.score<1).map(([id,a])=>({id,score:a.score,displayValue:a.displayValue}))});await browser.close();console.log(rows.at(-1));
}
await writeFile(out+'/summary.json',JSON.stringify({conditions:'Lighthouse 13.8.0 default simulated mobile throttling; documented desktop override; one sample per locale/device/playback, cold fresh browser. Returning marker injected before documents. Localhost production build, indexing intentionally disabled. SEO score intentionally penalized by noindex/robots. No field INP or ranking claims.',runs:rows},null,2));
