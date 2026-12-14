import type { Metadata } from "next";
import { profile, SITE_URL } from "@/content/profile";
import { education } from "@/content/experience";
import { certifications } from "@/content/certifications";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/types";
import type { Project } from "@/content/projects";

export type Page = "home" | "projects";

/** Absolute URL of every page in every locale (used by metadata, hreflang and the sitemap). */
export const pageUrls: Record<Page, Record<Locale, string>> = {
  home: { en: SITE_URL, es: `${SITE_URL}/es` },
  projects: { en: `${SITE_URL}/projects`, es: `${SITE_URL}/es/proyectos` },
};

const keywords = {
  en: ["Andy Clemente", "Andy Clemente Gago", "Software Engineer", "AI Developer", "RAG", "Flutter developer", "Next.js", "FastAPI", "Fullstack developer Mexico City", "CDMX", "Mexico", "Portfolio"],
  es: ["Andy Clemente", "Andy Clemente Gago", "Ingeniero Informático", "Ingeniero de software CDMX", "Desarrollador de IA", "RAG", "Desarrollador Flutter México", "Next.js", "FastAPI", "Desarrollador fullstack", "Ciudad de México", "Portafolio"],
} satisfies Record<Locale, string[]>;

const projectsCopy = {
  en: {
    title: "Software projects by Andy Clemente | SaaS, AI and apps",
    description: "Explore Kursaly, Assists and Ritmografía. Browse Andy Clemente’s SaaS platforms, AI tools, mobile apps and games by technology, with demos and source code.",
  },
  es: {
    title: "Proyectos de Andy Clemente | Software, IA y apps móviles",
    description: "Explora Kursaly, Assists y Ritmografía. Filtra los proyectos de Andy Clemente por tecnología y consulta demos, código y descargas de apps, juegos y plataformas SaaS.",
  },
} satisfies Record<Locale, { title: string; description: string }>;

export function buildMetadata(locale: Locale, page: Page = "home"): Metadata {
  const { title, description } = page === "home" ? dictionaries[locale].meta : projectsCopy[locale];
  const urls = pageUrls[page];
  const url = urls[locale];
  const preview = { url: `${SITE_URL}/og-${locale}.jpg`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: "Andy Clemente",
    keywords: keywords[locale],
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: {
      canonical: url,
      languages: { en: urls.en, es: urls.es, "x-default": urls.en },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Andy Clemente",
      images: [preview],
      type: page === "home" ? "profile" : "website",
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_MX"],
      ...(page === "home" ? { firstName: profile.firstName, lastName: "Clemente Gago", username: "AndyCG03" } : {}),
    },
    twitter: { card: "summary_large_image", title, description, creator: "@AndyClemente6", images: [preview] },
    formatDetection: { telephone: false },
  };
}

const person = (locale: Locale) => ({
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  givenName: profile.firstName,
  familyName: "Clemente Gago",
  jobTitle: profile.role[locale],
  description: dictionaries[locale].meta.description,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  image: { "@type": "ImageObject", url: `${SITE_URL}${profile.photo}`, width: 1080, height: 1666 },
  address: { "@type": "PostalAddress", addressLocality: "Ciudad de México", addressRegion: "CDMX", addressCountry: "MX" },
  nationality: { "@type": "Country", name: "Cuba" },
  knowsLanguage: [
    { "@type": "Language", name: "Spanish", alternateName: "es" },
    { "@type": "Language", name: "English", alternateName: "en" },
  ],
  knowsAbout: ["Software engineering", "Artificial intelligence", "Retrieval-Augmented Generation", "Flutter", "Next.js", "FastAPI", "Supabase", "Mobile development", "SaaS", "SEO"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad Tecnológica de La Habana José Antonio Echeverría (CUJAE)",
    sameAs: "https://www.cujae.edu.cu",
    address: { "@type": "PostalAddress", addressLocality: "La Habana", addressCountry: "CU" },
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: education.degree[locale],
      credentialCategory: "degree",
      recognizedBy: { "@type": "CollegeOrUniversity", name: "CUJAE" },
    },
    ...certifications
      .filter((c) => c.id !== "titulo" && !c.id.startsWith("icpc-"))
      .map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.title[locale],
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: c.issuer[locale].split(" · ")[0] },
      })),
  ],
  award: ["Premio al Mérito Científico Estudiantil (CUJAE 2026)", "Graduado Integral de Facultad (CUJAE 2026)"],
  worksFor: { "@type": "Organization", name: "Ritmografía", url: "https://www.ritmografia.com" },
  sameAs: Object.values(profile.socials),
});

const website = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Andy Clemente",
  inLanguage: ["en", "es"],
  publisher: { "@id": `${SITE_URL}/#person` },
  description: dictionaries[locale].meta.description,
});

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(locale),
      person(locale),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrls.home[locale]}#page`,
        url: pageUrls.home[locale],
        name: dictionaries[locale].meta.title,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
}

/** The catalogue describes a collection, not a second profile page. */
export function projectsJsonLd(locale: Locale, items: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: pageUrls.projects[locale],
    name: projectsCopy[locale].title,
    inLanguage: locale,
    isPartOf: website(locale),
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: profile.name, url: pageUrls.home[locale] },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.name,
          description: p.desc[locale],
          keywords: p.tags.join(", "),
          creator: { "@id": `${SITE_URL}/#person` },
          ...(p.live ? { url: p.live } : p.repo && !p.privateSource ? { url: `${profile.socials.github}/${p.repo}` } : {}),
          ...(p.image && !p.image.animated ? { image: `${SITE_URL}${p.image.src}` } : {}),
        },
      })),
    },
  };
}
