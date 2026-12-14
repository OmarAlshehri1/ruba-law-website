import { notFound } from "next/navigation";
import { InternalPage } from "@/components/internal-page";
import { internalPageIds, pagePath, resolvePage } from "@/lib/pages";
import { internalMetadata } from "@/lib/metadata";
type Props = { params: Promise<{ segments: string[] }> };
export function generateStaticParams() { return internalPageIds.map(id => ({ segments: pagePath("ar",id).slice(1).split("/") })); }
export async function generateMetadata({ params }: Props) { const id = resolvePage((await params).segments); return id ? internalMetadata("ar",id) : { title: "الصفحة غير موجودة", robots: {index:false,follow:false} }; }
export default async function Page({ params }: Props) { const id = resolvePage((await params).segments); if(!id) notFound(); return <InternalPage locale="ar" id={id}/>; }
