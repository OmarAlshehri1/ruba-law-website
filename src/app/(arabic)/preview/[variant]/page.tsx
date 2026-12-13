import { notFound } from "next/navigation";
import { Prototype } from "@/components/prototype";
import { isHeroVariant } from "@/lib/routes";
export function generateStaticParams() {
  return [{ variant: "a" }, { variant: "b" }];
}
export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  if (!isHeroVariant(variant)) notFound();
  return <Prototype locale="ar" variant={variant} explicitVariant={variant} />;
}
