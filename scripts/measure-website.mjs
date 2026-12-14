import { chromium } from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome'}); const samples=[];
const cases=[['ar',390,'/'],['ar',1440,'/'],['en',390,'/en'],['en',1440,'/en'],['ar',390,'/practice-area/contracts'],['en',1440,'/en/the-firm']];
for(const [locale,width,route] of cases)for(let run=1;run<=3;run++){
 const context=await browser.newContext({viewport:{width,height:width===390?844:1000}});const page=await context.newPage();
 const session=await context.newCDPSession(page);
 await session.send('Network.enable');await session.send('Network.setCacheDisabled',{cacheDisabled:true});
 await session.send('Emulation.setCPUThrottlingRate',{rate:4});
 await session.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1600000/8,uploadThroughput:750000/8});
 await page.addInitScript(()=>{
   window.__measure={cls:0,lcp:0};
   new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__measure.cls+=e.value}).observe({type:'layout-shift',buffered:true});
   new PerformanceObserver(list=>{for(const e of list.getEntries())window.__measure.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
 });
 await page.goto(`http://127.0.0.1:3000${route}`,{waitUntil:'networkidle'});await page.waitForTimeout(2200);
 samples.push({locale,width,route,run,...await page.evaluate(()=>{
  const n=performance.getEntriesByType('navigation')[0],r=performance.getEntriesByType('resource');return {...window.__measure,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,ttfb:n.responseStart,domContentLoaded:n.domContentLoadedEventEnd,transferBytes:r.reduce((sum,e)=>sum+e.transferSize,0)+n.transferSize,jsEncodedBytes:r.filter(e=>e.name.includes('.js')).reduce((sum,e)=>sum+e.encodedBodySize,0),headingFont:getComputedStyle(document.querySelector('h1')).fontFamily,loadedFonts:Array.from(document.fonts).filter(f=>f.status==='loaded').map(f=>({family:f.family,weight:f.weight})),image:document.querySelector('.cinematic-image img')?.currentSrc};
 })});await context.close();
}
await browser.close();const medians=[];
for(const [locale,width,route] of cases){
 const group=samples.filter(s=>s.locale===locale&&s.width===width&&s.route===route), row={locale,width,route};
 for(const key of ['lcp','fcp','ttfb','cls','transferBytes','jsEncodedBytes']){const values=group.map(s=>s[key]).sort((a,b)=>a-b);row[key]={min:values[0],median:values[1],max:values[2]};}medians.push(row);
}
await writeFile('../ruba-law-phase-03-complete-website-review/evidence/performance.json',JSON.stringify({conditions:'Chrome, local production server, cold browser contexts, HTTP cache disabled, 4x CPU slowdown, 1.6 Mbps down / 750 Kbps up, 150ms configured network latency, three runs per case. Not Lighthouse or field Core Web Vitals. No concurrent browser automation; host background activity is not controlled.',samples,medians},null,2));console.log(medians);
