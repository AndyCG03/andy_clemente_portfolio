import type { Localized } from "@/i18n/types";

export type Experience = {
  company: string;
  period: Localized;
  role: Localized;
  mode?: Localized;
  desc: Localized;
  stack: string[];
  current?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "Estudio digital",
    current: true,
    period: { en: "Oct 2026 — Present", es: "Oct 2026 — Actualidad" },
    role: { en: "Full Stack Developer & Digital Strategist", es: "Desarrollador Full Stack y Estratega Digital" },
    mode: { en: "Remote", es: "Remoto" },
    desc: {
      es: "Trabajo en un estudio donde se desarrolla software y se gestiona la presencia digital de más de diez negocios. Desarrollo plataformas SaaS como Kursaly y Extinguía, y gestiono los despliegues en infraestructura propia.",
      en: "I work at a studio that builds software and manages the digital presence of more than ten businesses. I build SaaS platforms such as Kursaly and Extinguía and manage deployments on my own infrastructure.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Docker"],
  },
  {
    company: "Ritmografía",
    current: true,
    period: { en: "Oct 2026 — Present", es: "Oct 2026 — Actualidad" },
    role: { en: "Co-founder & Developer", es: "Cofundador y desarrollador" },
    desc: {
      en: "I co-founded Ritmografía, a free app to learn touch typing to the beat of music, on the Microsoft Store and Linux. I work on the product end to end: a 40+ level course, a mode where you type a song's lyrics as it plays, an offline Flutter desktop app in Spanish and English, and the launch.",
      es: "Cofundé Ritmografía, una app gratuita para aprender mecanografía al ritmo de la música, en Microsoft Store y Linux. Trabajo en el producto de punta a punta: un curso de más de 40 niveles, un modo para escribir la letra de una canción mientras suena, una app de escritorio en Flutter sin conexión, en español e inglés, y el lanzamiento.",
    },
    stack: ["Flutter", "Desktop", "Product", "Launch"],
  },
  {
    company: "Devisi",
    period: { en: "Aug 2025 — Aug 2026", es: "Ago 2025 — Ago 2026" },
    role: { en: "Co-founder & Developer", es: "Cofundador y desarrollador" },
    desc: {
      en: "A software studio I co-founded. We built digital products end to end, from architecture to deployment, for real clients: SaaS, business sites and mobile apps.",
      es: "Un estudio de software que cofundé. Creamos productos digitales de punta a punta, de la arquitectura al despliegue, para clientes reales: SaaS, sitios de negocio y apps móviles.",
    },
    stack: ["Next.js", "Supabase", "Flutter", "Node.js"],
  },
  {
    company: "By ONTOP",
    period: { en: "Apr 2026 — Jun 2026", es: "Abr 2026 — Jun 2026" },
    role: { en: "WordPress Developer", es: "Desarrollador WordPress" },
    mode: { en: "Remote", es: "Remoto" },
    desc: {
      en: "Developed and maintained WordPress websites and produced content for the company's social channels.",
      es: "Desarrollo y mantenimiento de sitios en WordPress y creación de contenido para las redes sociales de la empresa.",
    },
    stack: ["WordPress", "Content"],
  },
  {
    company: "eti_tecnologías",
    period: { en: "Feb 2025 — Jun 2026", es: "Feb 2025 — Jun 2026" },
    role: { en: "Technical Programmer", es: "Programador Técnico" },
    mode: { en: "On-site", es: "Presencial" },
    desc: {
      en: "Led a unified platform for multiple virtual assistants on a RAG architecture: FastAPI with JWT, ChromaDB vector search, PDF/DOCX ingestion and Whisper. Presented it as a delegate at SIGESTIC 2025.",
      es: "Lideré una plataforma unificada para múltiples asistentes virtuales con arquitectura RAG: FastAPI con JWT, búsqueda vectorial con ChromaDB, ingesta de PDF/DOCX y Whisper. La presenté como delegado en SIGESTIC 2025.",
    },
    stack: ["FastAPI", "RAG", "ChromaDB", "Whisper"],
  },
  {
    company: "CUJAE",
    period: { en: "Mar 2025 — Mar 2026", es: "Mar 2025 — Mar 2026" },
    role: { en: "Technical Teaching Assistant (ATD)", es: "Asistente Técnico en Docencia (ATD)" },
    mode: { en: "On-site", es: "Presencial" },
    desc: {
      en: "Taught Introductory Programming (C) and Object-Oriented Programming (Java), graded exams and made video tutorials and teaching materials, helping 30+ students per group get through the hardest subjects of their first year.",
      es: "Impartí clases de Programación Introductoria (C) y Programación Orientada a Objetos (Java), califiqué pruebas y preparé videotutoriales y material didáctico, ayudando a más de 30 estudiantes por grupo a superar las asignaturas más duras de primer año.",
    },
    stack: ["C", "Java", "Trello", "Google Workspace", "n8n", "Claude Code", "Codex", "CapCut", "Remotion"],
  },
  {
    company: "Medialytic",
    period: { en: "Nov 2024 — Jun 2025", es: "Nov 2024 — Jun 2025" },
    role: { en: "Mobile Programmer", es: "Programador Mobile" },
    mode: { en: "Hybrid", es: "Híbrido" },
    desc: {
      en: "Intensive Flutter work with Dart, Provider and REST APIs. Built “El Chismoso”, a community-reporting app with GPS and photo upload.",
      es: "Trabajo intensivo en Flutter con Dart, Provider y APIs REST. Desarrollé “El Chismoso”, una app de reportes comunitarios con GPS y carga de fotos.",
    },
    stack: ["Flutter", "Dart", "REST"],
  },
];

export const education = {
  school: "CUJAE",
  schoolFull: "Universidad Tecnológica de La Habana",
  period: { en: "Feb 2023 — Jul 2026", es: "Feb 2023 — Jul 2026" } satisfies Localized,
  degree: { en: "B.Sc. Software Engineering", es: "Ingeniería Informática" } satisfies Localized,
  gpa: "4.51 / 5",
  thesis: {
    en: "Thesis: “Assists” — a platform for managing virtual assistants with Retrieval-Augmented Generation.",
    es: "Tesis: “Assists” — plataforma de gestión de asistentes virtuales con Generación Aumentada por Recuperación.",
  } satisfies Localized,
};

/** Certificate of Excellence in AI (CUJAE 2026). Set `hours` to show it on the site. */
export const aiCertificate = {
  credits: 177,
  hours: 2052 as number | null,
};

export type Achievement = {
  icon: "trophy" | "ai" | "research" | "megaphone" | "school" | "globe" | "game" | "book";
  title: Localized;
  sub: Localized;
};

export const achievements: Achievement[] = [
  {
    icon: "trophy",
    title: { en: "ICPC Caribbean qualifying round", es: "Clasificatoria del Caribe del ICPC" },
    sub: { en: "3 appearances · best rank #37", es: "3 participaciones · mejor puesto 37" },
  },
  {
    icon: "ai",
    title: { en: "Certificate of Excellence in AI", es: "Certificado de Inteligencia Artificial" },
    sub: { en: "CUJAE 2026 · 177 credits · 2,052 h", es: "CUJAE 2026 · 177 créditos · 2052 h" },
  },
  {
    icon: "research",
    title: { en: "Scientific Merit Award", es: "Premio al Mérito Científico Estudiantil" },
    sub: { en: "CUJAE 2026", es: "CUJAE 2026" },
  },
  {
    icon: "school",
    title: { en: "Integral Student of the Faculty", es: "Integral de Facultad" },
    sub: { en: "CUJAE 2026", es: "CUJAE 2026" },
  },
  {
    icon: "book",
    title: { en: "RENIA Publication", es: "Publicación en RENIA" },
    sub: { en: "Smart Greenhouse Prototype", es: "Prototipo de Invernadero Inteligente" },
  },
  {
    icon: "globe",
    title: { en: "Hackathons", es: "Hackatones" },
    sub: { en: "UNESCO · CNCEC · AVANCODE", es: "UNESCO · CNCEC · AVANCODE" },
  },
  {
    icon: "game",
    title: { en: "Global Game Jam 2025", es: "Global Game Jam 2025" },
    sub: { en: "“The Last Bubble”", es: "“The Last Bubble”" },
  },
  {
    icon: "megaphone",
    title: { en: "Excellence in Communication", es: "Vanguardia de Comunicación" },
    sub: { en: "FEU · CUJAE · 2024–2025", es: "FEU · CUJAE · 2024–2025" },
  },
];
