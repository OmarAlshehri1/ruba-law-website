import nextConfig from "../next.config";
import robots from "@/app/robots";
import { describe,it,expect,vi } from "vitest";
import {launchIndexingEnabled,pageIndexable,internalPreviewsEnabled} from "@/lib/indexing";
import {sitemapEntries} from "@/lib/sitemap";
import {localizedMetadata} from "@/lib/metadata";
import {internalPageIds} from "@/lib/pages";
import {structuredData,serializeJsonLd} from "@/lib/structured-data";
import {contentSecurityPolicy} from "@/lib/security";
const approved={NODE_ENV:"production",VERCEL_ENV:"production",RUBA_LAUNCH_APPROVAL:"approved",RUBA_CONTENT_APPROVED:"true"};
describe("launch protection",()=>{
 it("fails closed under incomplete approval and preview environments",()=>{
  for(const env of [{},{NODE_ENV:"production"},{...approved,VERCEL_ENV:"preview"},{...approved,NODE_ENV:"development"},{...approved,RUBA_CONTENT_APPROVED:"false"},{...approved,RUBA_LAUNCH_APPROVAL:"disabled"}]){expect(launchIndexingEnabled(env)).toBe(false);expect(sitemapEntries(env)).toEqual([]);}
 });
 it("requires separate legal approval and emits only canonical production pairs",()=>{
  expect(launchIndexingEnabled(approved)).toBe(true);expect(pageIndexable("privacy",approved)).toBe(false);
  const pending=sitemapEntries(approved);expect(pending).toHaveLength(22);
  const all=sitemapEntries({...approved,RUBA_LEGAL_APPROVED:"true"});expect(all).toHaveLength(26);expect(new Set(all.map(e=>e.url)).size).toBe(26);
  for(const entry of all){expect(entry.url).toMatch(/^https:\/\/ruba-law.com\//);expect(entry.url).not.toMatch(/preview|localhost/);expect(entry.lastModified).toBeUndefined();expect(entry.alternates?.languages).toHaveProperty('x-default');}
 });
 it("never enables internal comparisons on Vercel production",()=>{expect(internalPreviewsEnabled({...approved,RUBA_INTERNAL_PREVIEWS:"true"})).toBe(false);expect(internalPreviewsEnabled({RUBA_INTERNAL_PREVIEWS:"true"})).toBe(true);});
});
describe("localized search data",()=>{
 it("has unique titles, descriptions and supported schema without unsupported identities",()=>{
  const titles=new Set(),descriptions=new Set();for(const locale of ["ar","en"] as const)for(const id of ["home",...internalPageIds] as const){const meta=localizedMetadata(locale,id);expect(titles.has(meta.title)).toBe(false);titles.add(meta.title);expect(descriptions.has(meta.description)).toBe(false);descriptions.add(meta.description);const data=structuredData(locale,id);expect(data['@graph'].some(n=>n['@type']==='WebPage')).toBe(true);expect(JSON.stringify(data)).not.toMatch(/aggregateRating|reviewCount|LegalService|Person|openingHours|sameAs/);expect(meta.openGraph).toBeDefined();expect(meta.twitter).toBeDefined();}expect(titles.size).toBe(26);
 });
 it("escapes script delimiters in JSON-LD",()=>{expect(serializeJsonLd({text:'</script><script>alert(1)</script>'})).not.toContain('<');});
 it("enforces nonce scripts, rejects executable attributes and restricts browser capabilities",()=>{const csp=contentSecurityPolicy('test-nonce',false,true);expect(csp).toContain("'nonce-test-nonce'");expect(csp).not.toContain('unsafe-eval');expect(csp.split(';')[1]).not.toContain('unsafe-inline');expect(csp).toContain("frame-ancestors 'none'");expect(csp).toContain("form-action 'none'");expect(csp).toContain('upgrade-insecure-requests');expect(contentSecurityPolicy('x',true)).toContain('unsafe-eval');});
});

describe("environment consistency",()=>{
 it("protects production before approval and configures HSTS only for production",async()=>{
  try{vi.stubEnv("NODE_ENV","production");vi.stubEnv("VERCEL_ENV","production");vi.stubEnv("RUBA_LAUNCH_APPROVAL","disabled");
   const headers=await nextConfig.headers!();const global=headers.find(h=>h.source==="/:path*")!.headers;expect(global.some(h=>h.key==="Strict-Transport-Security")).toBe(true);expect(global.some(h=>h.key==="X-Robots-Tag"&&h.value.includes("noindex"))).toBe(true);expect(JSON.stringify(robots())).toContain('"disallow":"/"');expect(sitemapEntries()).toEqual([]);
   vi.stubEnv("VERCEL_ENV","preview");expect((await nextConfig.headers!()).find(h=>h.source==="/:path*")!.headers.some(h=>h.key==="Strict-Transport-Security")).toBe(false);
  }finally{vi.unstubAllEnvs();}
 });
 it("simulates approved sitemap/robots/metadata consistency without enabling a server",async()=>{
  try{for(const [key,value] of Object.entries({...approved,RUBA_LEGAL_APPROVED:"true"}))vi.stubEnv(key,value);
   expect(sitemapEntries()).toHaveLength(26);expect(JSON.stringify(robots())).toContain('"allow":"/"');expect(localizedMetadata("ar","home").robots).toMatchObject({index:true,follow:true});expect((await nextConfig.headers!()).find(h=>h.source==="/:path*")!.headers.some(h=>h.key==="X-Robots-Tag")).toBe(false);
  }finally{vi.unstubAllEnvs();}
 });
});
