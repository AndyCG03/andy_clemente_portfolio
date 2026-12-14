import { Landing } from "@/components/Landing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("en", "projects");

export default function Page() {
  return <Landing locale="en" archive />;
}
