import type { Viewport } from "next";
import { RootShell } from "@/components/layout/RootShell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("es");
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark light" };

export default function SpanishLayout({ children }: LayoutProps<"/es">) {
  return <RootShell locale="es">{children}</RootShell>;
}
