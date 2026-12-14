import type { MetadataRoute } from "next";
import { launchIndexingEnabled, legalIndexingEnabled, SITE_ORIGIN } from "@/lib/indexing";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  return launchIndexingEnabled()?{rules:{userAgent:"*",allow:"/",disallow:["/preview/","/en/preview/",...(!legalIndexingEnabled()?["/privacy","/terms","/en/privacy","/en/terms"]:[])]},sitemap:SITE_ORIGIN+"/sitemap.xml"}:{rules:{userAgent:"*",disallow:"/"}};
}
