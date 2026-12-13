import type { ReactNode } from "react";
import { Document } from "@/components/document";
export { prototypeMetadata as metadata } from "@/lib/metadata";
export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="ar">{children}</Document>;
}
