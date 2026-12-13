import { homepageMetadata } from "@/lib/metadata";
import { Prototype } from "@/components/prototype";
export const metadata = homepageMetadata("en");
export default function Page() {
  return <Prototype locale="en" />;
}
