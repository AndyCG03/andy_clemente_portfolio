import { Landing } from "@/components/Landing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("es", "projects");

export default function Page() {
  return <Landing locale="es" archive />;
}
