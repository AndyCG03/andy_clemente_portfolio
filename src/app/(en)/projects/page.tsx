import { Landing } from "@/components/Landing";
import { SITE_URL } from "@/content/profile";
const languages = {
  es: SITE_URL + "/es/proyectos",
  en: SITE_URL + "/projects",
};
export const metadata = {
  title: "Projects · Andy Clemente",
  alternates: { canonical: languages.en, languages },
  openGraph: { title: "Projects · Andy Clemente", url: languages.en },
};
export default function Page() {
  return <Landing locale="en" archive />;
}
