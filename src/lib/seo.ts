import type { Metadata } from "next";
import { profile, SITE_URL } from "@/content/profile";
import { dictionaries } from "@/i18n/dictionaries";
import { localePath, type Locale } from "@/i18n/types";

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = dictionaries[locale].meta;
  const url = `${SITE_URL}${localePath[locale] === "/" ? "" : localePath[locale]}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: ["Andy Clemente Gago", "Andy Clemente", "Software Engineer", "AI Developer", "RAG", "Flutter", "Next.js", "FastAPI", "CDMX", "México", "Mexico City"],
    authors: [{ name: profile.name, url: SITE_URL }],
    alternates: {
      canonical: url,
      languages: { en: SITE_URL, es: `${SITE_URL}/es`, "x-default": SITE_URL },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Andy Clemente",
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    // Share images come from opengraph-image.tsx / twitter-image.tsx in each locale folder.
    twitter: { card: "summary_large_image", title, description },
  };
}

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role[locale],
    url: SITE_URL,
    email: profile.email,
    image: `${SITE_URL}${profile.photo}`,
    address: { "@type": "PostalAddress", addressLocality: "Ciudad de México", addressRegion: "CDMX", addressCountry: "MX" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "CUJAE — Universidad Tecnológica de La Habana" },
    worksFor: { "@type": "Organization", name: "Devisi" },
    sameAs: Object.values(profile.socials),
  };
}
