import type { IconType } from "react-icons";
import {
  SiAndroidstudio, SiC, SiDart, SiExpress, SiFastapi, SiFfmpeg, SiFlutter, SiGit, SiGithub,
  SiJavascript, SiLatex, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiOpenjdk, SiPostgresql, SiPython,
  SiReact, SiSqlite, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiVuedotjs, SiWordpress,
} from "react-icons/si";
import { TbBrain, TbBrandAdobe, TbBrandOpenai, TbDatabase, TbPalette, TbStack2 } from "react-icons/tb";
import type { Localized } from "@/i18n/types";

export type Skill = { name: string; icon: IconType };
export type SkillGroup = { id: string; title: Localized; blurb: Localized; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: { en: "AI & Backend", es: "IA & Backend" },
    blurb: { en: "RAG pipelines, APIs and models running where they're needed.", es: "Pipelines RAG, APIs y modelos corriendo donde hacen falta." },
    skills: [
      { name: "Python", icon: SiPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "RAG", icon: TbBrain },
      { name: "Whisper", icon: TbBrandOpenai },
      { name: "NestJS", icon: SiNestjs },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
    ],
  },
  {
    id: "mobile",
    title: { en: "Mobile & Desktop", es: "Mobile & Escritorio" },
    blurb: { en: "Cross-platform apps with Flutter, from phone to Windows.", es: "Apps multiplataforma con Flutter, del móvil a Windows." },
    skills: [
      { name: "Flutter", icon: SiFlutter },
      { name: "Dart", icon: SiDart },
      { name: "Provider", icon: TbStack2 },
      { name: "Android Studio", icon: SiAndroidstudio },
    ],
  },
  {
    id: "web",
    title: { en: "Web & Frontend", es: "Web & Frontend" },
    blurb: { en: "Fast, accessible interfaces and full SaaS products.", es: "Interfaces rápidas y accesibles, y productos SaaS completos." },
    skills: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "WordPress", icon: SiWordpress },
    ],
  },
  {
    id: "data",
    title: { en: "Data", es: "Datos" },
    blurb: { en: "Relational, embedded and vector stores.", es: "Bases relacionales, embebidas y vectoriales." },
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Supabase", icon: SiSupabase },
      { name: "MySQL", icon: SiMysql },
      { name: "SQLite", icon: SiSqlite },
      { name: "ChromaDB", icon: TbDatabase },
    ],
  },
  {
    id: "lang",
    title: { en: "Foundations", es: "Fundamentos" },
    blurb: { en: "The languages I teach — and compete with.", es: "Los lenguajes que enseño — y con los que compito." },
    skills: [
      { name: "C", icon: SiC },
      { name: "Java", icon: SiOpenjdk },
      { name: "LaTeX", icon: SiLatex },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools & Design", es: "Herramientas & Diseño" },
    blurb: { en: "Shipping, versioning and making it look good.", es: "Desplegar, versionar y que se vea bien." },
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "FFmpeg", icon: SiFfmpeg },
      { name: "Adobe", icon: TbBrandAdobe },
      { name: "Canva", icon: TbPalette },
    ],
  },
];

/** Flat list for the marquee. */
export const marqueeSkills: Skill[] = skillGroups.flatMap((g) => g.skills);
