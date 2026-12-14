import { internalPreviewsEnabled } from "@/lib/indexing";
import { notFound } from "next/navigation";
import { Prototype } from "@/components/prototype";
import { isHeroVariant } from "@/lib/routes";
export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  if (!internalPreviewsEnabled() || !isHeroVariant(variant)) notFound();
  return <Prototype locale="en" variant={variant} explicitVariant={variant} />;
}
