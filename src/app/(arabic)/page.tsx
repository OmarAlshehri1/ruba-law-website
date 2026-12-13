import { homepageMetadata } from "@/lib/metadata";
import { Prototype } from "@/components/prototype";
export const metadata = homepageMetadata("ar");
export default function Page() {
  return <Prototype locale="ar" />;
}
