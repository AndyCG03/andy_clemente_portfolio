import type { Localized } from "@/i18n/types";

export type Certification = {
  id: string;
  title: Localized;
  issuer: Localized;
  /** Scan or export of the document in /public. Without one, a typographic card is shown. */
  image?: { src: string; width: number; height: number };
  href?: string;
};

const same = (s: string): Localized => ({ es: s, en: s });

export const certifications: Certification[] = [
  {
    id: "titulo",
    title: { es: "Título de Ingeniero Informático", en: "B.Sc. in Software Engineering" },
    issuer: same("CUJAE · 2026"),
    image: { src: "/cujae/titulo.jpg", width: 335, height: 480 },
  },
  {
    id: "ia",
    title: { es: "Certificado de Excelencia en Inteligencia Artificial", en: "Certificate of Excellence in Artificial Intelligence" },
    issuer: { es: "CUJAE · 177 créditos · 2052 horas", en: "CUJAE · 177 credits · 2,052 hours" },
    image: { src: "/cujae/ia.jpg", width: 540, height: 800 },
  },
  {
    id: "merito",
    title: { es: "Premio al Mérito Científico Estudiantil", en: "Student Scientific Merit Award" },
    issuer: same("CUJAE · 2026"),
    image: { src: "/cujae/merito.jpg", width: 329, height: 480 },
  },
  {
    id: "integralidad",
    title: { es: "Graduado Integral de Facultad", en: "Outstanding All-Around Graduate" },
    issuer: same("CUJAE · 2026"),
    image: { src: "/cujae/integralidad.jpg", width: 370, height: 480 },
  },
  {
    id: "linkedin-etica",
    title: same("Ética en la era de la inteligencia artificial generativa"),
    issuer: same("LinkedIn Learning · 2026"),
    image: { src: "/certs/linkedin-etica.webp", width: 900, height: 695 },
  },
  {
    id: "canva-ia",
    title: same("Trabajar mejor con IA"),
    issuer: same("Canva Design School · 2026"),
    image: { src: "/certs/canva-ia.webp", width: 900, height: 636 },
  },
  {
    id: "canva-docentes",
    title: same("Fundamentos para docentes"),
    issuer: same("Canva Design School · 2026"),
    image: { src: "/certs/canva-docentes.webp", width: 900, height: 636 },
  },
  {
    id: "icpc-2024",
    title: { es: "ICPC · Clasificatoria del Caribe 2024 · Puesto 37", en: "ICPC Caribbean qualifying round 2024 · Rank 37" },
    issuer: same("ICPC · GoldenTeam · 2024"),
    image: { src: "/certs/icpc-2024.webp", width: 900, height: 636 },
  },
  {
    id: "icpc-2025",
    title: { es: "ICPC · Clasificatoria del Caribe 2025 · Puesto 70", en: "ICPC Caribbean qualifying round 2025 · Rank 70" },
    issuer: same("ICPC · 2025"),
    image: { src: "/certs/icpc-2025.webp", width: 900, height: 636 },
  },
  {
    id: "icpc-2023",
    title: { es: "ICPC · Clasificatoria del Caribe 2023 · Puesto 97", en: "ICPC Caribbean qualifying round 2023 · Rank 97" },
    issuer: same("ICPC · 2023"),
    image: { src: "/certs/icpc-2023.webp", width: 900, height: 636 },
  },
  {
    id: "google-ia-marketing",
    title: { es: "Google: IA Práctica para Marketing", en: "Google: Practical AI for Marketing" },
    issuer: same("Santander Open Academy · 2026"),
    image: { src: "/certs/google-ia-marketing.webp", width: 900, height: 559 },
  },
  {
    id: "efset",
    title: same("EF SET English Certificate · 49/100 B1 Intermediate"),
    issuer: same("EF SET · 2026"),
    image: { src: "/certs/efset.webp", width: 637, height: 900 },
    href: "https://cert.efset.org/tDrBcC",
  },
  {
    id: "linkedin-ingles",
    title: { es: "Inglés de negocios: dominar las reuniones en línea", en: "Business English: Mastering Online Meetings" },
    issuer: same("LinkedIn Learning · 2026"),
    image: { src: "/certs/linkedin-ingles.webp", width: 900, height: 695 },
  },
  {
    id: "big-seo",
    title: { es: "Curso de SEO para IA y Google", en: "SEO for AI and Google course" },
    issuer: same("BIG school · 2026"),
    image: { src: "/certs/big-seo.webp", width: 900, height: 725 },
  },
];
