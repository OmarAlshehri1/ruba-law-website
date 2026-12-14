import { headers } from "next/headers";
import { structuredData, serializeJsonLd } from "@/lib/structured-data";
import type { Locale } from "@/lib/routes";
import type { PageId } from "@/lib/pages";
export async function StructuredData({locale,id}:{locale:Locale;id:PageId}){
  const nonce=(await headers()).get("x-nonce")||undefined;
  return <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(structuredData(locale,id))}}/>;
}
