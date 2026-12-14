import type { Viewport } from "next";
import { RootShell } from "@/components/layout/RootShell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("en");
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark light" };

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <RootShell locale="en">{children}</RootShell>;
}
