import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Andy Clemente Gago — Software Engineer & AI Developer";
export const size = ogSize;
export const contentType = "image/jpeg";

export default function Image() {
  return renderOgImage("en");
}
