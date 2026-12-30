import type { Metadata } from "next";
import { profile, SITE_URL } from "@/content/profile";
import { education } from "@/content/experience";
import { graduation, courses } from "@/content/certifications";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/types";
import type { Project } from "@/content/projects";
import type { Case } from "@/content/cases";

export type Page = "home" | "projects";

/** Absolute URL of every page in every locale (used by metadata, hreflang and the sitemap). */
export const pageUrls: Record<Page, Record<Locale, string>> = {
  home: { en: SITE_URL, es: `${SITE_URL}/es` },
  projects: { en: `${SITE_URL}/projects`, es: `${SITE_URL}/es/proyectos` },
};

/** URL (or path) of a case study in one locale. */
export const caseUrl = (slug: string, locale: Locale, relative = false) =>
  (relative ? "" : SITE_URL) + (locale === "es" ? "/es/proyectos/" : "/projects/") + slug;

const projectsCopy = {
  en: {
    title: "Andy Clemente Gago | Software projects, AI and apps",
    description: "Explore SISEM’s store, Seguringo, Kursaly and Mezia, digital menus via NFC and QR. Browse live projects, demos and source code by Andy Clemente Gago.",
  },
  es: {
    title: "Proyectos de Andy Clemente Gago | Software, IA y apps",
    description: "Conoce la tienda de SISEM, Seguringo, Kursaly y Mezia, menús digitales con NFC y QR. Explora sitios en vivo, demos y código de mis proyectos.",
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

export function caseMetadata(locale: Locale, item: Case): Metadata {
  const base = buildMetadata(locale, "projects");
  const title = `${item.project} | ${locale === "es" ? "Caso de Andy Clemente Gago" : "Case study by Andy Clemente Gago"}`;
  const description = item.lead[locale];
  const url = caseUrl(item.slug, locale);
  const en = caseUrl(item.slug, "en");
  const preview = { url: `${SITE_URL}/casos/${item.video}-${locale}.jpg`, width: 1440, height: 810, alt: item.project };
  return {
    ...base,
    title,
    description,
    alternates: { canonical: url, languages: { en, es: caseUrl(item.slug, "es"), "x-default": en } },
    openGraph: { ...base.openGraph, title, description, url, type: "article", images: [preview] },
    twitter: { ...base.twitter, title, description, images: [preview] },
  };
}

const person = (locale: Locale) => ({
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  alternateName: profile.handle,
  givenName: profile.firstName,
  familyName: "Clemente Gago",
  jobTitle: profile.role[locale],
  description: dictionaries[locale].meta.description,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  image: { "@type": "ImageObject", url: `${SITE_URL}${profile.photo}`, width: 1080, height: 1666 },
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
    ...[...graduation.filter((c) => c.id === "ia"), ...courses]
      .map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.title[locale],
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: c.issuer[locale].split(" · ")[0] },
      })),
  ],
  award: graduation.filter(c => ["merito", "integralidad", "vanguardia"].includes(c.id))
    .map(c => c.title[locale] + " (" + c.issuer[locale] + ")"),
  worksFor: { "@type": "Organization", name: "Ritmografía", url: "https://www.ritmografia.com" },
  sameAs: Object.values(profile.socials),
});

const website = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: profile.name,
  alternateName: profile.handle,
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
        description: dictionaries[locale].meta.description,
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
    description: projectsCopy[locale].description,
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

/** One case study: the work, its video and where it sits in the site. */
export function caseJsonLd(locale: Locale, item: Case) {
  const url = caseUrl(item.slug, locale);
  const media = `${SITE_URL}/casos/${item.video}-${locale}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#case`,
        url,
        name: item.project,
        description: item.lead[locale],
        inLanguage: locale,
        keywords: item.stack.join(", "),
        image: `${media}.jpg`,
        creator: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: profile.name, url: pageUrls.home[locale] },
        sameAs: item.links.map((link) => link.href),
        video: {
          "@type": "VideoObject",
          name: item.project,
          description: item.lead[locale],
          thumbnailUrl: `${media}.jpg`,
          contentUrl: `${media}.mp4`,
          uploadDate: "2026-12-30T12:00:00-06:00",
          duration: `PT${item.seconds[locale]}S`,
          inLanguage: locale,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Andy Clemente", item: pageUrls.home[locale] },
          { "@type": "ListItem", position: 2, name: dictionaries[locale].nav.projects, item: pageUrls.projects[locale] },
          { "@type": "ListItem", position: 3, name: item.project, item: url },
        ],
      },
    ],
  };
}
