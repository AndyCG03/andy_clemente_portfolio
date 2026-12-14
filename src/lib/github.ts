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
const translations: Record<string, string> = {
  "AndyCG03.github.io": "Privacy policies and app-ads.txt for Andy’s apps.",
  "cerito-cruz": "A web version of tic-tac-toe built with Vue.",
  "La-Perreta": "Local shift sales tracking with Flutter.",
  piscina_elisa: "Website for Piscina Elisa.",
  "premium-detailing":
    "A detailing website built with React, Vite, Tailwind and Supabase.",
  screen_tutorial_flutter:
    "Interactive onboarding for Flutter apps with Lottie animations.",
  stockfacil_web:
    "StockFácil website and an administration panel for access keys.",
};
const extra: Record<string, [string, ProjectCategory, string, string]> = {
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
  "The-Last-Burble": [
    "The Last Burble",
    "tools",
    "Videojuego creado para la Global Game Jam 2025.",
    "A game created for Global Game Jam 2025.",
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
    .filter(
      (r) =>
        !known.some(
          (p) => p.repo === r.name || p.extra?.href.endsWith("/" + r.name),
        ),
    )
    .map((r): Project => {
      const [name, category, es, en] = extra[r.name] ?? [
        r.name.replace(/[-_]+/g, " "),
        r.language === "Dart" || /flutter|keyboard/i.test(r.name)
          ? "mobile"
          : /ia-para/.test(r.name)
            ? "ai"
            : /cerito|AndyCG03$/.test(r.name)
              ? "tools"
              : "web",
        r.description || "Repositorio público de Andy Clemente.",
        translations[r.name] ||
          r.description ||
          "Public repository by Andy Clemente.",
      ];
      return {
        name,
        repo: r.name,
        lang: r.language || "GitHub",
        categories: [category],
        desc: { es, en },
        tags: r.language ? [r.language] : [],
        stars: r.stargazers_count,
        ...(/-releases$|-Game$|pliegue-app/.test(r.name)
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
  const order = [
    "Ritmografía",
    "Zafra",
    "Assists",
    "Mezia",
    "La Hora Muerta",
    "Handful Recipes",
    "BotForger",
    "Pliegue",
  ];
  const rank = (p: Project) =>
    order.includes(p.name) ? order.indexOf(p.name) : 100;
  return [...known, ...more].sort(
    (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name),
  );
}
