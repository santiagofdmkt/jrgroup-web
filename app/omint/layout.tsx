import type { Metadata } from "next";
import { metadataPrepaga } from "@/lib/seo";

export const metadata: Metadata = metadataPrepaga("omint");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
