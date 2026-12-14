import {chromium} from '@playwright/test';
import path from 'node:path';
import {writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const root=path.resolve('../ruba-law-phase-03-complete-website-review');
const browser=await chromium.launch({channel:'chrome'}),page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],cancellations=[];
page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>{const failure=r.failure()?.errorText;if(failure==='net::ERR_ABORTED')cancellations.push(r.url());else errors.push(r.url()+': '+failure)});
await page.goto(pathToFileURL(root+'/index.html').href);
const slugs=await page.locator('#page option').evaluateAll(nodes=>nodes.map(node=>node.value));let cases=0;
for(const locale of ['ar','en'])for(const width of [390,768,1440])for(const slug of slugs){
 await page.selectOption('#locale',locale);await page.selectOption('#width',String(width));await page.selectOption('#page',slug);
 await page.waitForFunction(expected=>{const img=document.getElementById('screen');return img.complete&&img.naturalWidth>0&&img.currentSrc.endsWith(expected);},`${locale}-${width}-${slug.replaceAll('/','--')||'home'}.png`);cases++;
}
await page.selectOption('#page','the-firm');await page.selectOption('#width','1440');await page.screenshot({path:root+'/evidence/review-index-desktop.png'});
await page.setViewportSize({width:390,height:844});await page.selectOption('#width','390');await page.screenshot({path:root+'/evidence/review-index-mobile.png'});
const media=await page.evaluate(async()=>Promise.all(Array.from(document.querySelectorAll('video')).map(video=>new Promise((resolve,reject)=>{
 const check=()=>video.error?reject(new Error(video.error.message)):resolve({src:video.currentSrc,duration:video.duration});
 if(video.readyState>=1)check();else{video.addEventListener('loadedmetadata',check,{once:true});video.addEventListener('error',check,{once:true});setTimeout(()=>reject(new Error('Metadata timeout')),10000);}
}))));
for(const video of await page.locator('video').all()){await video.evaluate(async v=>{v.muted=true;await v.play();});await page.waitForTimeout(150);await video.evaluate(v=>v.pause());}
await browser.close();
const result={cases,media,errors,expectedRequestCancellations:cancellations,note:'Chrome can cancel intermediate image requests during rapid selection changes and MP4 metadata range reads. Each selected image URL independently completed; every video metadata/duration and playback was checked.'};
await writeFile(root+'/evidence/review-index-check.json',JSON.stringify(result,null,2));console.log({cases,videos:media.length,errors});
if(cases!==84||media.length!==8||errors.length||media.some(m=>!Number.isFinite(m.duration)||m.duration<=0))process.exitCode=1;
