import { describe, expect, it } from "vitest";
import { internalPageIds, pagePath, resolvePage } from "@/lib/pages";
describe("stable bilingual page identities",()=>{
  for(const id of internalPageIds) it(`${id} resolves identically across locale prefixes`,()=>{
    const ar=pagePath("ar",id),en=pagePath("en",id);
    expect(en).toBe(`/en${ar}`);
    expect(resolvePage(ar.slice(1).split("/"))).toBe(id);
  });
  it("preserves recovered WordPress paths",()=>{
    expect(resolvePage(["about"])).toBeUndefined();expect(pagePath("ar","services")).toBe("/practice-area");expect(pagePath("ar","contact")).toBe("/contact");
  });
  it("rejects unknown and nested lookalike routes",()=>{
    expect(resolvePage(["unknown"])).toBeUndefined();expect(resolvePage(["the-firm","extra"])).toBeUndefined();expect(resolvePage(["practice-area","missing"])).toBeUndefined();
  });
});
