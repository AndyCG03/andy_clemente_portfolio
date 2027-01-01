import type { Localized } from "@/i18n/types";
import { sisem } from "./sisem";

export const projectCategories = [
  "all",
  "ai",
  "mobile",
  "web",
  "tools",
] as const;
export type ProjectCategory = Exclude<
  (typeof projectCategories)[number],
  "all"
>;

export type Project = {
  /** GitHub repository name (used to look up live stars). Omit for private sources. */
  repo?: string;
  name: string;
  categories: ProjectCategory[];
  lang: string;
  desc: Localized;
  tags: string[];
  live?: string;
  /** Extra public link when the source is private (e.g. releases repo). */
  extra?: { label: Localized; href: string };
  featured?: boolean;
  /** Source code is private — show only the live product. */
  privateSource?: boolean;
  /** Fallback when the GitHub API is unavailable. */
  stars?: number;
  /** Screenshot in /public/projects. `contain` for phone-shaped shots; `animated` skips optimization. */
  image?: { src: string; fit?: "cover" | "contain"; animated?: boolean };
};

export const langColors = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Dart: "#00B4AB",
  Shell: "#89e051",
  HTML: "#e34c26",
  TeX: "#3D6117",
} as const;

export const projects: Project[] = [
  {
    name: "Kursaly",
    live: "https://kursaly.com",
    image: { src: "/projects/kursaly.jpg" },
    featured: true,
    categories: ["web", "ai"],
    lang: "SaaS",
    tags: ["Mercado Pago", "LMS", "IA"],
    desc: {
      es: "Creé Kursaly para que cada institución pueda tener su propia academia en línea. Desde un mismo lugar puede vender cursos con Mercado Pago, proteger los videos y emitir certificados verificables por QR.",
      en: "I built Kursaly so institutions can run their own branded online academies. They can sell courses through Mercado Pago, protect video lessons and issue certificates that anyone can verify with a QR code.",
    },
  },

  {
    name: "Mezia",
    live: "https://mezia.com.mx",
    image: { src: "/projects/card-mezia.webp" },
    categories: ["web"],
    lang: "TypeScript",
    featured: true,
    privateSource: true,

    desc: {
      en: "SaaS that gives every brick-and-mortar business its own mobile page — menu, Google reviews, WiFi access and loyalty stamps — activated by tapping an NFC tag or scanning a QR.",
      es: "SaaS que da a cada negocio físico su propia página móvil — menú, reseñas de Google, WiFi y sellos de fidelidad — activada con un toque NFC o un código QR.",
    },
    tags: ["Next.js", "Supabase", "NFC", "SaaS"],
  },
  {
    repo: "Trabajo_de_diploma-Andy_Clemente",
    name: "Assists",
    categories: ["ai"],
    lang: "FastAPI",
    featured: true,
    desc: {
      en: "For my thesis at CUJAE, I built Assists so teams can query their own documents. Retrieval and answer generation run locally, without external AI services.",
      es: "Para mi tesis en la CUJAE desarrollé Assists. Permite consultar documentos propios con IA. Tanto la búsqueda como la generación de respuestas se ejecutan en local, sin depender de servicios externos.",
    },
    tags: ["RAG", "FastAPI", "ChromaDB", "LLM"],
  },
  {
    repo: "ai-api-service",
    name: "FastNeural",
    categories: ["ai"],
    lang: "Python",
    stars: 5,
    desc: {
      en: "Self-hosted REST API for local AI: text generation, Whisper transcription, embeddings and OCR. API-key auth with granular permissions, tuned for low-resource hardware — no cloud required.",
      es: "API REST autoalojada para IA local: generación de texto, transcripción con Whisper, embeddings y OCR. Autenticación por API keys con permisos granulares, optimizada para hardware modesto — sin nube.",
    },
    tags: ["FastAPI", "Whisper", "OCR", "Embeddings"],
  },
  {
    name: "Triaptic",
    live: "https://triaptic.com",
    image: { src: "/projects/site-triaptic.jpg" },
    categories: ["web"],
    lang: "TypeScript",
    tags: ["Next.js", "React", "TypeScript"],
    featured: true,
    desc: {
      es: "Desarrollé el sitio bilingüe de Triaptic, una agencia de marketing digital. Una red interactiva de sinapsis presenta la marca y el recorrido explica cómo trabajan la estrategia, el contenido y las campañas.",
      en: "I built a bilingual website for Triaptic, a digital marketing agency. An interactive network of synapses introduces the brand before visitors explore the team’s approach to strategy, content and paid campaigns.",
    },
  },
  {
    name: "SISEM",
    live: sisem.site,
    featured: true,
    image: { src: "/projects/site-sisem.jpg" },
    categories: ["web"],
    lang: "Web",
    tags: ["E-commerce", "Seguringo", "ES / EN"],
    desc: {
      es: "Mi alianza empresarial con SISEM acerca la seguridad industrial a las empresas con tres productos. El sitio presenta los servicios, la tienda reúne el catálogo de equipos y Seguringo permite practicar desde el móvil.",
      en: "My business partnership with SISEM has produced three tools. Companies can explore industrial safety services on the website, browse equipment in the store and practice safety skills on mobile with Seguringo.",
    },
  },
  {
    name: "Tienda SISEM",
    live: sisem.store,
    image: { src: "/projects/tienda-sisem.webp" },
    categories: ["web"],
    lang: "E-commerce",
    tags: ["ES / EN", "SISEM"],
    desc: {
      es: "Como parte de mi alianza empresarial con SISEM, desarrollé una tienda bilingüe con panel para administrar el catálogo. Separé la lógica de venta del almacenamiento para poder cambiar de base de datos.",
      en: "As part of my business partnership with SISEM, I built a bilingual store with a panel to manage the catalog. I kept sales logic separate from storage so the database can be replaced independently.",
    },
  },
  {
    repo: "zafra",
    name: "Zafra",
    image: { src: "/projects/card-zafra.webp" },
    categories: ["mobile", "tools"],
    lang: "Dart",
    stars: 2,
    desc: {
      en: "Narrative decision game inspired by Reigns: rule a fictional Caribbean island and balance the people, the economy, foreign relations and the State apparatus — one swipe at a time.",
      es: "Juego narrativo de decisiones inspirado en Reigns: gobierna una isla caribeña ficticia y equilibra al pueblo, la economía, las relaciones exteriores y el aparato del Estado — swipe a swipe.",
    },
    tags: ["Flutter", "Game", "Narrative"],
  },
  {
    repo: "devisistore",
    name: "DevisiStore",
    image: { src: "/projects/card-devisistore.webp" },
    categories: ["web"],
    lang: "JavaScript",
    stars: 1,
    live: "https://devisistore.devisisoft.com",
    desc: {
      en: "Multi-tenant digital catalog platform. Every business gets its own public page with products, images, prices, full customization and direct WhatsApp ordering.",
      es: "Plataforma multiusuario de catálogos digitales. Cada negocio tiene su página pública con productos, imágenes, precios, personalización total y pedidos directos por WhatsApp.",
    },
    tags: ["Node.js", "Express", "SQLite", "EJS"],
  },
  {
    repo: "al_toque_app",
    name: "alTOQUE",
    image: { src: "/projects/card-altoque.webp" },
    categories: ["mobile"],
    lang: "Dart",
    stars: 3,
    desc: {
      en: "Cuba's exchange rates at a glance: the informal market, the central bank and commercial banks, with elTOQUE data served through my own NestJS API. It includes a calculator, up to 90 days of history and Android widgets.",
      es: "Las tasas de cambio de Cuba de un vistazo: mercado informal, Banco Central y bancos, con datos de elTOQUE y una API propia en NestJS. Incluye calculadora, histórico de hasta 90 días y widgets para Android.",
    },
    tags: ["Flutter", "NestJS", "Finance"],
  },
  {
    name: "Fogata",
    image: { src: "/projects/card-fogata.webp" },
    categories: ["mobile", "tools"],
    lang: "Dart",
    privateSource: true,
    extra: {
      label: { en: "Downloads", es: "Descargas" },
      href: "https://github.com/AndyCG03/fogata-releases",
    },
    desc: {
      en: "Social party games for camping nights — a Flutter app designed to be played around the fire, offline, with friends.",
      es: "Juegos sociales para noches de campismo — una app Flutter pensada para jugar alrededor de la fogata, sin conexión y con amigos.",
    },
    tags: ["Flutter", "Games", "Offline"],
  },
  {
    name: "Tumbo",
    image: { src: "/projects/card-tumbo.webp" },
    categories: ["mobile", "tools"],
    lang: "Dart",
    privateSource: true,
    desc: {
      en: "A block puzzle with a twist: place pieces on an 8×8 board, then rotate it 90° so gravity drops the blocks into chain cascades. Daily challenge, endless mode and missions — a Flutter game for Android.",
      es: "Un puzzle de bloques con giro: colocas piezas en un tablero de 8×8 y lo giras 90° para que la gravedad haga caer los bloques en cascadas en cadena. Reto diario, modo infinito y misiones — un juego en Flutter para Android.",
    },
    tags: ["Flutter", "Firebase", "Games"],
  },
  {
    repo: "qrfri",
    name: "QRfri",
    image: { src: "/projects/qrfri.webp", fit: "contain" },
    categories: ["mobile"],
    lang: "Dart",
    desc: {
      en: "Create, customize, save and scan QR codes with no account and no server. Your library lives on your device.",
      es: "Crea, personaliza, guarda y escanea códigos QR sin cuenta ni servidor. Tu biblioteca vive en tu dispositivo.",
    },
    tags: ["Flutter", "QR", "Local-first"],
  },
  {
    repo: "comprimimus",
    name: "Comprimimus",
    categories: ["mobile", "tools"],
    lang: "Dart",
    desc: {
      en: "Desktop + mobile Flutter toolbox to compress, convert and edit images, video, PDF and audio.",
      es: "Caja de herramientas Flutter (escritorio y móvil) para comprimir, convertir y editar imágenes, video, PDF y audio.",
    },
    tags: ["Flutter", "Desktop", "FFmpeg"],
  },
  {
    repo: "winsnake_tools",
    name: "WinSnake Tools",
    image: { src: "/projects/winsnake.gif", animated: true },
    categories: ["tools"],
    lang: "Dart",
    stars: 2,
    desc: {
      en: "A Windows desktop widget: an animated snake that roams freely over your screen, always on top, with a context menu of system utilities.",
      es: "Widget de escritorio para Windows: una serpiente animada que camina libre por tu pantalla, siempre visible, con un menú de utilidades del sistema.",
    },
    tags: ["Flutter", "Windows", "Widget"],
  },
  {
    repo: "biocu",
    name: "BioCU",
    categories: ["mobile"],
    lang: "Dart",
    desc: {
      en: "Flutter + NestJS platform for reporting environmental issues. Citizens send geo-tagged reports from mobile; the API handles the rest.",
      es: "Plataforma Flutter + NestJS para reportar problemas medioambientales. La ciudadanía envía reportes geolocalizados desde el móvil; la API hace el resto.",
    },
    tags: ["Flutter", "NestJS", "Maps"],
  },
  {
    repo: "backend-smart-task",
    name: "Smart Task",
    categories: ["ai"],
    lang: "Python",
    stars: 2,
    desc: {
      en: "Backend for an AI-powered ticket manager built for developers, designed around how real dev teams actually work.",
      es: "Backend para un gestor de tickets con IA pensado para programadores, diseñado en torno a cómo trabajan los equipos reales.",
    },
    tags: ["Python", "AI", "API"],
  },
  {
    repo: "VidCrush---Video-Compresor",
    name: "VidCrush Pro",
    categories: ["tools"],
    lang: "Shell",
    stars: 2,
    desc: {
      en: "Terminal video compressor powered by FFmpeg. Magic Folder mode: drop a folder and it processes everything. Also crafts optimized GIFs.",
      es: "Compresor de video por terminal con FFmpeg. Modo Carpeta Mágica: suelta una carpeta y procesa todo. También genera GIFs optimizados.",
    },
    tags: ["Shell", "FFmpeg", "CLI"],
  },
  {
    repo: "reyssi-travels",
    name: "Reyssi Travels",
    image: { src: "/projects/card-reyssi.webp" },
    categories: ["web"],
    lang: "HTML",
    live: "https://reyssitravels.com",
    desc: {
      en: "Website for an adventure & nature travel advisory: elegant mobile-first landing, inquiry form backed by a REST API and floating WhatsApp button.",
      es: "Sitio para una asesoría de viajes de aventura y naturaleza: landing elegante mobile-first, formulario con API REST y botón flotante de WhatsApp.",
    },
    tags: ["Node.js", "Express", "Landing"],
  },
  {
    repo: "ASIJAE",
    name: "ASIJAE",
    categories: ["ai"],
    lang: "Python",
    stars: 1,
    desc: {
      en: "Q&A assistant for CUJAE students built with scikit-learn and TF-IDF — my first step into information retrieval.",
      es: "Asistente de consultas para estudiantes de la CUJAE con scikit-learn y TF-IDF — mi primer paso en recuperación de información.",
    },
    tags: ["scikit-learn", "TF-IDF", "NLP"],
  },
];
