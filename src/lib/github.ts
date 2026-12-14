const demos: Record<string, string> = {
  Asteroid: "https://darylllorenzo.github.io/asteroid-landing/",
  "premium-detailing": "https://premium-detailing-seven.vercel.app",
  ena_beauty__salon: "https://ena-beauty-salon.vercel.app",
  "seguringo-releases": "https://seguringo.sisem.com.mx",
  "the-king-professional-welding":
    "https://the-king-professional-welding.vercel.app",
};
import evidence from "@/content/evidence.json";
import "server-only";
import snapshot from "@/content/public-repos.json";
import { GITHUB_USER } from "@/content/profile";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "@/content/projects";

type Repo = (typeof snapshot)[number];
export async function publicRepos(): Promise<Repo[]> {
  const list: Repo[] = [];
  try {
    for (let page = 1; ; page++) {
      const response = await fetch(
        "https://api.github.com/users/" +
          GITHUB_USER +
          "/repos?type=owner&per_page=100&page=" +
          page,
        {
          next: { revalidate: 21600 },
          signal: AbortSignal.timeout(5000),
        },
      );
      if (!response.ok) return snapshot;
      const rows: (Repo & { private: boolean })[] = await response.json();
      for (const item of rows) if (item.private === false) list.push(item);
      if (rows.length < 100) return list;
    }
  } catch {
    return snapshot;
  }
}
const extra: Record<string, [string, ProjectCategory, string, string]> = {
  "premium-detailing":["Premium Auto & Trucks Detailing","web","Catálogo de servicios de limpieza de autos y flotas en Houston, con tarifas, membresías y resultados de trabajos realizados.","A Houston vehicle detailing site with service pricing, memberships, fleet options and a gallery of completed work."],
  "ena_beauty__salon":["Ena’s Beauty Salon","web","Sitio bilingüe para un salón de Katy, Texas. Reúne servicios, portafolio de cortes y contacto para reservar.","Bilingual salon website for a stylist in Katy, Texas, with services, a portfolio and booking contacts."],
  "the-king-professional-welding":["The King of Professional Welding","web","Sitio bilingüe para un taller de soldadura y reparación de remolques. Presenta trabajos realizados y facilita solicitar un presupuesto.","Bilingual site for a welding and trailer repair shop, featuring past work and quote requests."],
  "ritmografia-releases": [
    "Ritmografía",
    "tools",
    "Aprende mecanografía al ritmo de la música.",
    "Learn to type to the beat of music.",
  ],
  "BotForger-Game": [
    "BotForger",
    "tools",
    "Un juego móvil para aprender programación orientada a objetos construyendo robots.",
    "Learn object-oriented programming by building robots in a mobile game.",
  ],
  "la-hora-muerta": [
    "La Hora Muerta",
    "tools",
    "Terror psicológico y acertijos en primera persona para Android y Windows.",
    "A first-person psychological horror game for Android and Windows.",
  ],
  "pliegue-app": [
    "Pliegue",
    "mobile",
    "Un clóset digital que vive en tu teléfono.",
    "A digital wardrobe that lives on your phone.",
  ],
  "handful-recipes": [
    "Handful Recipes",
    "ai",
    "Recupera recetas familiares a partir de vídeos con Meta AI.",
    "Turn family videos into recipes with Meta AI.",
  ],
  "seguringo-releases": [
    "Seguringo",
    "mobile",
    "Aprendizaje de normas de seguridad industrial en Android.",
    "Learn industrial safety standards on Android.",
  ],
  ritmia: [
    "Ritmia",
    "mobile",
    "Organiza tus suscripciones desde una app en Flutter.",
    "A subscription tracker built with Flutter.",
  ],
  "al-tiro": [
    "Hoy Circula MX",
    "mobile",
    "Calendario de circulación por zona en México.",
    "Driving restrictions by area in Mexico.",
  ],
  Asteroid: [
    "Asteroid",
    "tools",
    "Editor de diagramas para modelado con Tropos e i*.",
    "A desktop diagram editor for Tropos and i* models.",
  ],
};
export function catalog(repos: Repo[]): Project[] {
  const known = projects
    .filter((p) => !p.repo || repos.some((r) => r.name === p.repo))
    .map((p) => ({
      ...p,
      stars: repos.find((r) => r.name === p.repo)?.stargazers_count ?? p.stars,
    }));
  const more = repos
    .filter((r) => Object.hasOwn(extra, r.name))
    .map((r): Project => {
      const [name, category, es, en] = extra[r.name];
      const downloads = [
        "ritmografia-releases",
        "BotForger-Game",
        "pliegue-app",
        "la-hora-muerta",
        "seguringo-releases",
      ].includes(r.name);
      return {
        name,
        repo: r.name,
        lang: r.language || "GitHub",
        categories: [category],
        desc: { es, en },
        tags: r.language ? [r.language] : [],
        stars: r.stargazers_count,
        ...(downloads
          ? {
              extra: {
                label: { es: "Descargas", en: "Downloads" },
                href:
                  "https://github.com/" +
                  GITHUB_USER +
                  "/" +
                  r.name +
                  "/releases",
              },
            }
          : {}),
      };
    });
  // Only editorially selected projects can appear, even after a GitHub refresh.
  const order = [
    "Kursaly",
    "Reyssi Travels",
    "DevisiStore",
    "BotForger",
    "La Hora Muerta",
    "Assists",
    "Ritmografía",
    "Zafra",
    "Premium Auto & Trucks Detailing",
    "Ena’s Beauty Salon",
    "The King of Professional Welding",
    "Asteroid",
    "Pliegue",
    "Seguringo",
    "Al Toque",
    "BioCU",
    "Ritmia",
    "QRfri",
  ];
  const rank = (p: Project) => order.indexOf(p.name);
  return [...known, ...more]
    .filter((p) => rank(p) >= 0)
    .map((p): Project => {
      const data = evidence[p.repo as keyof typeof evidence];
      return {
        ...p,
        featured: rank(p) < 8,
        live: demos[p.repo || ""] || p.live,
        tags: [...new Set([...p.tags, ...(data?.tags || [])])],
        image: ["premium-detailing","ena_beauty__salon","the-king-professional-welding","Asteroid"].includes(p.repo||"")?{src:"/projects/site-"+p.repo+".jpg"}:p.image || (data?.image as Project["image"]) || undefined,
      };
    })
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}
