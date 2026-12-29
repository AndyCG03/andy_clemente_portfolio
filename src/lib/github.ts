import { sisem } from "@/content/sisem";

const demos: Record<string, string> = {
  Asteroid: "https://darylllorenzo.github.io/asteroid-landing/",
  "premium-detailing": "https://www.premiumdetailwork.com",
  ena_beauty__salon: "https://www.enasbeautysalon.com",
  "seguringo-releases": sisem.app,
  "ritmografia-releases": "https://www.ritmografia.com",
  "the-king-professional-welding":
    "https://www.kingprofessionalwelding.com",
};
/** Horizontal covers (16:9) for projects without a presentable wide screenshot. */
const covers: Record<string, string> = {
  "BotForger-Game": "botforger",
  "ritmografia-releases": "ritmografia",
  "seguringo-releases": "seguringo",
  "Trabajo_de_diploma-Andy_Clemente": "assists",
  "la-hora-muerta": "la-hora-muerta",
  "visto307-releases": "visto307",
  zafra: "zafra",
  devisistore: "devisistore",
  "ai-api-service": "fastneural",
  "ia-para-todos-cujae": "ia-para-todos",
  DistiNode: "distinode",
  "rejuvenece-zen": "zen-spa",
  "pliegue-app": "pliegue",
  al_toque_app: "al-toque",
  "al-tiro": "hoy-circula",
  "backend-smart-task": "smart-task",
  ASIJAE: "asijae",
  biocu: "biocu",
  ritmia: "ritmia",
  qrfri: "qrfri",
  comprimimus: "comprimimus",
  "VidCrush---Video-Compresor": "vidcrush",
  winsnake_tools: "winsnake",
  "La-Perreta": "la-perreta",
  stockfacil_web: "stockfacil",
  piscina_elisa: "piscina",
  "Lupi-Pet": "lupi-pet",
  screen_tutorial_flutter: "flutter-tutorial",
  "The-Last-Burble": "last-bubble",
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
  "visto307-releases": [
    "Visto a las 3:07",
    "mobile",
    "Un juego de terror psicológico que ocurre dentro del teléfono de una desconocida. Tiene siete capítulos y nueve finales, en español e inglés.",
    "A psychological horror game that takes place inside a stranger’s phone. It has seven chapters and nine endings, in Spanish and English.",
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
    "Desarrollé Seguringo para SISEM, una aplicación para practicar normas de seguridad industrial desde el móvil.",
    "I built Seguringo for SISEM so workers can practice industrial safety standards on their phones.",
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
  DistiNode: [
    "DistiNode",
    "web",
    "App educativa para diseñar sistemas distribuidos en equipo y verlos funcionar en vivo: cada petición es un tren que recorre un mapa de metro.",
    "An educational app to design distributed systems as a team and watch them run live, with every request travelling like a train across a metro map.",
  ],
  "rejuvenece-zen": [
    "Rejuvenece Zen Spa",
    "web",
    "Sitio para un spa en el Centro de la CDMX, con pantalla de carga de marca y reservas por WhatsApp.",
    "Website for a day spa in downtown Mexico City, with a branded loading screen and WhatsApp bookings.",
  ],
  stockfacil_web: [
    "StockFácil",
    "mobile",
    "App de inventario y ventas que funciona sin internet, con un sitio de promoción y un panel para gestionar claves de acceso.",
    "An inventory and sales app that works offline, plus a promo site and an admin panel to manage access keys.",
  ],
  piscina_elisa: [
    "Piscina La Elisa",
    "web",
    "Landing responsiva para una piscina en La Habana con precios, galería, ubicación y contacto por WhatsApp.",
    "Responsive landing page for a pool in Havana with pricing, gallery, location and WhatsApp contact.",
  ],
  "ia-para-todos-cujae": [
    "IA Para Todos",
    "ai",
    "Plataforma multijugador para enseñar IA en la CUJAE: seis juegos con LLM y hasta 30 estudiantes por sala.",
    "A multiplayer platform to teach AI at CUJAE: six LLM-powered games and up to 30 students per room.",
  ],
  "La-Perreta": [
    "La Perreta POS",
    "mobile",
    "Punto de venta Android 100 % local: productos, turnos y ventas en SQLite, sin internet ni cuentas.",
    "A fully offline Android point of sale: products, shifts and sales stored in SQLite, no internet or accounts.",
  ],
  "Lupi-Pet": [
    "Lupi Pet",
    "web",
    "Tienda en línea para mascotas con carrito que termina el pedido por WhatsApp.",
    "An online pet store whose cart completes the order over WhatsApp.",
  ],
  screen_tutorial_flutter: [
    "Flutter Tutorial",
    "mobile",
    "Sistema de onboarding para apps Flutter con animaciones Lottie interactivas.",
    "An onboarding system for Flutter apps with interactive Lottie animations.",
  ],
  "The-Last-Burble": [
    "The Last Bubble",
    "tools",
    "Juego creado en equipo durante la Global Game Jam 2025.",
    "A team game made during Global Game Jam 2025.",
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
        "visto307-releases",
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
    "BotForger",
    "SISEM",
    "Mezia",
    "Ritmografía",
    "Triaptic",
    "Tienda SISEM",
    "Seguringo",
    "Zafra",
    "Visto a las 3:07",
    "Assists",
    "FastNeural",
    "IA Para Todos",
    "DistiNode",
    "Premium Auto & Trucks Detailing",
    "Ena’s Beauty Salon",
    "The King of Professional Welding",
    "Rejuvenece Zen Spa",
    "Handful Recipes",
    "DevisiStore",
    "La Hora Muerta",
    "Fogata",
    "Tumbo",
    "Pliegue",
    "Al Toque",
    "Hoy Circula MX",
    "Smart Task",
    "ASIJAE",
    "BioCU",
    "Ritmia",
    "QRfri",
    "Comprimimus",
    "WinSnake Tools",
    "VidCrush Pro",
    "La Perreta POS",
    "StockFácil",
    "Piscina La Elisa",
    "Lupi Pet",
    "Flutter Tutorial",
    "The Last Bubble",
  ];
  const rank = (p: Project) => order.indexOf(p.name);
  return [...known, ...more]
    .filter((p) => rank(p) >= 0)
    .map((p): Project => {
      const data = evidence[p.repo as keyof typeof evidence];
      return {
        ...p,
        featured: rank(p) < 6,
        live: demos[p.repo || ""] || p.live,
        tags: [...new Set([...p.tags, ...(data?.tags || [])])],
        image: covers[p.repo || ""]
          ? { src: "/projects/card-" + covers[p.repo || ""] + ".webp" }
          : ["premium-detailing", "ena_beauty__salon", "the-king-professional-welding"].includes(p.repo || "")
            ? { src: "/projects/site-" + p.repo + ".jpg" }
            : p.image || (data?.image as Project["image"]) || undefined,
      };
    })
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}
