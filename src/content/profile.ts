import type { Localized } from "@/i18n/types";

export const SITE_URL = "https://andyclemente.com";
export const GITHUB_USER = "AndyCG03";

export const profile = {
  name: "Andy Clemente Gago",
  firstName: "Andy",
  lastName: "Clemente",
  handle: "Andy Clemente",
  email: "ing.andyclemente@gmail.com",
  phone: "+52 55 7915 7685",
  phoneHref: "tel:+525579157685",
  /** Opens WhatsApp with the message already written. */
  whatsapp: {
    en: "https://wa.me/525579157685?text=" + encodeURIComponent("Hi Andy, I saw your portfolio and I’d like to tell you about a project."),
    es: "https://wa.me/525579157685?text=" + encodeURIComponent("Hola, Andy. Vi tu portafolio y quiero contarte sobre un proyecto."),
  } satisfies Localized,
  location: { en: "Remote", es: "Remoto" } satisfies Localized,
  cv: { en: "/Andy_Clemente_CV.pdf?v=7", es: "/Andy_Clemente_CV_ES.pdf?v=7" } satisfies Localized,
  photo: "/retrato.png",
  role: {
    en: "Software Engineer & AI Developer",
    es: "Ingeniero Informático & AI Developer",
  } satisfies Localized,
  /** Rotating roles for the hero terminal line. */
  roles: {
    en: ["Software Engineer", "AI & RAG Developer", "Flutter Mobile Dev", "Fullstack Builder", "Co-founder @ Ritmografía"],
    es: ["Ingeniero Informático", "Desarrollador IA & RAG", "Mobile Dev con Flutter", "Fullstack Builder", "Cofundador @ Ritmografía"],
  } satisfies Localized<string[]>,
  /** Date the professional journey started (Medialytic) — drives the "years of experience" stat. */
  careerStart: "2024-11-01",
  socials: {
    github: "https://github.com/AndyCG03",
    linkedin: "https://www.linkedin.com/in/andy-clemente-gago/",
    x: "https://x.com/AndyClemente6",
    instagram: "https://instagram.com/ing.andyclemente",
  },
} as const;

