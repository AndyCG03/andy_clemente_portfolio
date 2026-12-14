import type { Localized } from "@/i18n/types";

export type Experience = {
  company: string;
  period: Localized;
  role: Localized;
  desc: Localized;
  stack: string[];
  current?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "Devisi",
    current: true,
    period: { en: "Aug 2025 — Present", es: "Ago 2025 — Actualidad" },
    role: { en: "Co-founder", es: "Co-fundador" },
    desc: {
      en: "My own software venture. We build digital products end to end — from architecture to deployment — for real clients: SaaS, business sites and mobile apps.",
      es: "Mi propio emprendimiento de software. Construimos productos digitales de punta a punta — de la arquitectura al despliegue — para clientes reales: SaaS, sitios de negocio y apps móviles.",
    },
    stack: ["Next.js", "Supabase", "Flutter", "Node.js"],
  },
  {
    company: "By ONTOP",
    period: { en: "Apr 2026 — Jun 2026", es: "Abr 2026 — Jun 2026" },
    role: { en: "WordPress Developer", es: "Desarrollador WordPress" },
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
    desc: {
      en: "Led a unified platform for multiple virtual assistants on a RAG architecture: FastAPI with JWT, ChromaDB vector search, PDF/DOCX ingestion and Whisper. Presented it as a delegate at SIGESTIC 2025.",
      es: "Lideré una plataforma unificada para múltiples asistentes virtuales con arquitectura RAG: FastAPI con JWT, búsqueda vectorial con ChromaDB, ingesta de PDF/DOCX y Whisper. La presenté como delegado en SIGESTIC 2025.",
    },
    stack: ["FastAPI", "RAG", "ChromaDB", "Whisper"],
  },
  {
    company: "CUJAE",
    period: { en: "Mar 2025 — Mar 2026", es: "Mar 2025 — Mar 2026" },
    role: { en: "Teaching Assistant", es: "Profesor Auxiliar" },
    desc: {
      en: "Taught Introductory Programming (C) and Object-Oriented Programming (Java), helping 30+ students per group get through the hardest subjects of their first year.",
      es: "Impartí Programación Introductoria (C) y Programación Orientada a Objetos (Java), ayudando a más de 30 estudiantes por grupo a superar las asignaturas más duras de primer año.",
    },
    stack: ["C", "Java", "Mentoring"],
  },
  {
    company: "Medialytic",
    period: { en: "Nov 2024 — Jun 2025", es: "Nov 2024 — Jun 2025" },
    role: { en: "Mobile Programmer", es: "Programador Mobile" },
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
    title: { en: "ICPC Caribbean Finals", es: "ICPC Final del Caribe" },
    sub: { en: "3× qualifier · best rank #37", es: "3× clasificado · mejor posición #37" },
  },
  {
    icon: "ai",
    title: { en: "Certificate of Excellence in AI", es: "Certificado de Excelencia en IA" },
    sub: { en: "CUJAE 2026 · 177 credits · 2,052 h", es: "CUJAE 2026 · 177 créditos · 2052 h" },
  },
  {
    icon: "research",
    title: { en: "Scientific Merit Award", es: "Premio al Mérito Científico" },
    sub: { en: "CUJAE 2026", es: "CUJAE 2026" },
  },
  {
    icon: "school",
    title: { en: "Integral Student of the Faculty", es: "Estudiante Integral de la Facultad" },
    sub: { en: "CUJAE 2026", es: "CUJAE 2026" },
  },
  {
    icon: "book",
    title: { en: "RENIA Publication", es: "Publicación en RENIA" },
    sub: { en: "Smart Greenhouse Prototype", es: "Prototipo de Invernadero Inteligente" },
  },
  {
    icon: "globe",
    title: { en: "International Hackathons", es: "Hackathones internacionales" },
    sub: { en: "UNESCO · CNCEC · AVANCODE", es: "UNESCO · CNCEC · AVANCODE" },
  },
  {
    icon: "game",
    title: { en: "Global Game Jam 2025", es: "Global Game Jam 2025" },
    sub: { en: "“The Last Burble”", es: "“The Last Burble”" },
  },
  {
    icon: "megaphone",
    title: { en: "Vanguard in Communication & Research", es: "Vanguardia en Comunicación e Investigación" },
    sub: { en: "CUJAE 2026", es: "CUJAE 2026" },
  },
];
