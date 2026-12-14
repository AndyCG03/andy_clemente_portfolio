import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Andy Clemente Gago — Ingeniero Informático & AI Developer";
export const size = ogSize;
export const contentType = "image/jpeg";

export default function Image() {
  return renderOgImage("es");
}
