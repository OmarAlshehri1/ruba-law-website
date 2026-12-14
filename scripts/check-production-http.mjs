import {mkdir,writeFile} from 'node:fs/promises';
import http from 'node:http';import https from 'node:https';
const get=(url,headers={})=>new Promise((resolve,reject)=>{const u=new URL(url);const req=(u.protocol==='https:'?https:http).get(u,{headers},res=>{res.resume();res.on('end',()=>resolve({status:res.statusCode,headers:res.headers}));});req.on('error',reject);});
const out=process.env.RUBA_REVIEW_OUTPUT||'../ruba-law-phase-05-production-readiness/evidence';await mkdir(out,{recursive:true});
const base=process.env.RUBA_AUDIT_URL||'http://127.0.0.1:3000',cases=[];
for(const slug of ['about','practice-area','contact']){
 const r=await get(base+'/'+slug+'/?utm_source=legacy&ref=test'),location=r.headers.location,u=new URL(location,base);cases.push({source:`/${slug}/?utm_source=legacy&ref=test`,status:r.status,location,pass:r.status===308&&u.pathname===`/${slug}`&&u.search==='?utm_source=legacy&ref=test'});
 const target=await get(u);cases.push({source:u.pathname+u.search,status:target.status,pass:target.status===200});
}
for(const source of ['/contact?ref=legacy','/about/?ref=legacy']){const r=await get(base+source,{host:'www.ruba-law.com'}),target='https://ruba-law.com'+source.replace('/?','?');cases.push({source,host:'www.ruba-law.com',status:r.status,location:r.headers.location,pass:r.status===308&&r.headers.location===target});}
const r=await get(base+'/');const headers=Object.fromEntries(Object.entries(r.headers).filter(([key])=>['content-security-policy','strict-transport-security','x-robots-tag','x-frame-options','x-content-type-options','referrer-policy','permissions-policy','cache-control'].includes(key)).map(([k,v])=>[k,v.replace(/nonce-[^']+/g,'nonce-[per-response]')]));
await writeFile(out+'/redirect-validation.json',JSON.stringify({base,cases},null,2));await writeFile(out+'/security-headers.json',JSON.stringify({base,headers,note:'HSTS is production-build-only; clean production-mode verification is separately reported.'},null,2));console.log({cases:cases.length,failures:cases.filter(c=>!c.pass)});if(cases.some(c=>!c.pass))process.exitCode=1;
