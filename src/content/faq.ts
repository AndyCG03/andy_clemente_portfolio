import type { Localized } from "@/i18n/types";
import { profile } from "./profile";

export type FaqItem = { q: Localized; a: Localized };
export type FaqCategory = { id: string; label: Localized; items: FaqItem[] };

/** Instant answers — served locally, no API call needed. */
export const faq: FaqCategory[] = [
  {
    id: "work",
    label: { en: "Experience", es: "Experiencia" },
    items: [
      {
        q: { en: "What is Andy doing right now?", es: "¿A qué se dedica Andy ahora?" },
        a: {
          en: "Since October 2026, Andy has worked at a digital studio as a full stack developer and digital strategist. He is also a co-founder of Ritmografía, a free app to learn typing to the beat of music (ritmografia.com). Before that he co-founded Devisi (2025–2026) and led a RAG-based virtual-assistant platform at eti_tecnologías.",
          es: "Desde octubre de 2026, Andy trabaja en un estudio digital como desarrollador full stack y estratega digital. También es cofundador de Ritmografía, una app gratuita para aprender mecanografía al ritmo de la música (ritmografia.com). Antes cofundó Devisi (2025–2026) y lideró una plataforma de asistentes virtuales con RAG en eti_tecnologías.",
        },
      },
      {
        q: { en: "What did he build at eti_tecnologías?", es: "¿Qué construyó en eti_tecnologías?" },
        a: {
          en: "A unified platform for multiple virtual assistants on a RAG architecture: FastAPI with JWT, ChromaDB vector search, PDF/DOCX processing and Whisper for audio. He presented it at SIGESTIC 2025.",
          es: "Una plataforma unificada para múltiples asistentes virtuales con arquitectura RAG: FastAPI con JWT, búsqueda vectorial con ChromaDB, procesamiento de PDF/DOCX y Whisper para audio. La presentó en SIGESTIC 2025.",
        },
      },
      {
        q: { en: "Has he taught programming?", es: "¿Ha dado clases de programación?" },
        a: {
          en: "Yes — as a Technical Teaching Assistant (ATD) at CUJAE (2025–2026) he taught Introductory Programming in C and OOP in Java to groups of 30+ students, and made video tutorials and teaching materials for them.",
          es: "Sí — como Asistente Técnico en Docencia (ATD) en la CUJAE (2025–2026) impartió Programación Introductoria en C y POO en Java a grupos de más de 30 estudiantes, y preparó videotutoriales y material didáctico.",
        },
      },
    ],
  },
  {
    id: "projects",
    label: { en: "Projects", es: "Proyectos" },
    items: [
      {
        q: { en: "What are his flagship projects?", es: "¿Cuáles son sus proyectos estrella?" },
        a: {
          en: "Kursaly, Reyssi Travels, BotForger, SISEM (website, store and Seguringo), Mezia (mobile pages for restaurants via NFC and QR) and Ritmografía. The full catalogue has 35+ projects at andyclemente.com/projects.",
          es: "Kursaly, Reyssi Travels, BotForger, SISEM (sitio, tienda y Seguringo), Mezia (páginas móviles para restaurantes con NFC y QR) y Ritmografía. El catálogo completo tiene más de 35 proyectos en andyclemente.com/es/proyectos.",
        },
      },
      {
        q: { en: "Where can I see his code?", es: "¿Dónde puedo ver su código?" },
        a: {
          en: `All public work lives on GitHub: ${profile.socials.github}. Live products include kursaly.com and ritmografia.com.`,
          es: `Todo su trabajo público está en GitHub: ${profile.socials.github}. Entre sus productos en vivo están kursaly.com y ritmografia.com.`,
        },
      },
    ],
  },
  {
    id: "skills",
    label: { en: "Skills", es: "Habilidades" },
    items: [
      {
        q: { en: "What's his main stack?", es: "¿Cuál es su stack principal?" },
        a: {
          en: "AI/Backend: Python, FastAPI, RAG, Whisper, NestJS. Mobile: Flutter & Dart. Web: TypeScript, Next.js, React. Data: PostgreSQL, Supabase, SQLite, ChromaDB.",
          es: "IA/Backend: Python, FastAPI, RAG, Whisper, NestJS. Mobile: Flutter y Dart. Web: TypeScript, Next.js, React. Datos: PostgreSQL, Supabase, SQLite, ChromaDB.",
        },
      },
      {
        q: { en: "Does he know Flutter?", es: "¿Sabe Flutter?" },
        a: {
          en: "Very well — Flutter is his main mobile tool. He has shipped apps like Ritmografía (desktop, Microsoft Store and Linux), al_toque_app, QRfri, Comprimimus, Zafra and Fogata.",
          es: "Muy bien — Flutter es su herramienta principal en mobile. Ha publicado apps como Ritmografía (escritorio, en Microsoft Store y Linux), al_toque_app, QRfri, Comprimimus, Zafra y Fogata.",
        },
      },
    ],
  },
  {
    id: "awards",
    label: { en: "Achievements", es: "Logros" },
    items: [
      {
        q: { en: "What competitions has he joined?", es: "¿En qué competencias ha participado?" },
        a: {
          en: "He took part in the ICPC Caribbean qualifying round three times (best rank #37), and competed in UNESCO, CNCEC and AVANCODE hackathons plus Global Game Jam 2025.",
          es: "Participó tres veces en la clasificatoria del Caribe del ICPC (mejor puesto 37) y compitió en hackathones de UNESCO, CNCEC y AVANCODE, además de la Global Game Jam 2025.",
        },
      },
      {
        q: { en: "Any academic distinctions?", es: "¿Tiene distinciones académicas?" },
        a: {
          en: "He graduated from CUJAE in 2026 with a 4.51 GPA, a Certificate of Excellence in AI (177 credits, 2,052 hours), the Scientific Merit Award and the Integral Student of the Faculty distinction.",
          es: "Se graduó de la CUJAE en 2026 con índice 4.51, Certificado de Excelencia en IA (177 créditos, 2052 horas), Premio al Mérito Científico y la distinción de Estudiante Integral de la Facultad.",
        },
      },
      {
        q: { en: "What certifications does he have?", es: "¿Qué certificaciones tiene?" },
        a: {
          en: "Besides his degree and the CUJAE Certificate of Excellence in AI: Claude Code 101 (Claude Academy, Anthropic), EF SET English B1 (49/100), Google Practical AI for Marketing (Santander Open Academy), SEO for AI and Google (BIG school), LinkedIn Learning courses on generative-AI ethics and business English, and Canva's Working better with AI and Teaching fundamentals.",
          es: "Además del título y el Certificado de Excelencia en IA de la CUJAE: Claude Code 101 (Claude Academy, Anthropic), EF SET de inglés B1 (49/100), Google IA Práctica para Marketing (Santander Open Academy), SEO para IA y Google (BIG school), cursos de LinkedIn Learning sobre ética en IA generativa e inglés de negocios, y Trabajar mejor con IA y Fundamentos para docentes de Canva.",
        },
      },
    ],
  },
  {
    id: "contact",
    label: { en: "Contact", es: "Contacto" },
    items: [
      {
        q: { en: "How can I reach Andy?", es: "¿Cómo contacto a Andy?" },
        a: {
          en: `Email ${profile.email}, phone ${profile.phone}, or LinkedIn (/in/andy-clemente-gago). His CV is downloadable at andyclemente.com.`,
          es: `Email ${profile.email}, teléfono ${profile.phone} o LinkedIn (/in/andy-clemente-gago). Su CV se descarga en andyclemente.com.`,
        },
      },
      {
        q: { en: "Is he open to new projects?", es: "¿Está abierto a nuevos proyectos?" },
        a: {
          en: "Yes. Andy is open to projects and collaborations: web platforms, apps and AI. WhatsApp and email are the fastest ways to reach him.",
          es: "Sí. Andy está abierto a proyectos y colaboraciones: plataformas web, apps e IA. Lo más rápido es escribirle por WhatsApp o por correo.",
        },
      },
    ],
  },
];
