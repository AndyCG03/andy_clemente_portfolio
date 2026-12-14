import { Landing } from "@/components/Landing";
import { SITE_URL } from "@/content/profile";
const languages = {
  es: SITE_URL + "/es/proyectos",
  en: SITE_URL + "/projects",
};
export const metadata = {
  title: "Proyectos · Andy Clemente",
  alternates: { canonical: languages.es, languages },
  openGraph: { title: "Proyectos · Andy Clemente", url: languages.es },
};
export default function Page() {
  return <Landing locale="es" archive />;
}
