import { internalPageIds, pagePath, type PageId } from "./pages";
import { pageIndexable, SITE_ORIGIN, type IndexingEnvironment } from "./indexing";
import type { MetadataRoute } from "next";
export function sitemapEntries(env: IndexingEnvironment = process.env): MetadataRoute.Sitemap {
  return ["ar","en"].flatMap(locale=>(["home",...internalPageIds] as PageId[]).filter(id=>pageIndexable(id,env)).map(id=>{
    const ar=SITE_ORIGIN+pagePath("ar",id),en=SITE_ORIGIN+pagePath("en",id);
    return {url:locale==="ar"?ar:en,alternates:{languages:{"ar-SA":ar,"en-SA":en,"x-default":ar}}};
  }));
}
