import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { profile, SITE_URL } from "@/content/profile";
import { caseUrl, pageUrls } from "@/lib/seo";

const locales = ["en", "es"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (["home", "projects"] as const).flatMap((page) =>
    locales.map((locale) => ({
      url: pageUrls[page][locale],
      alternates: { languages: { ...pageUrls[page], "x-default": pageUrls[page].en } },
      ...(page === "home" ? { images: [`${pageUrls.home.en}${profile.photo}`] } : {}),
    })),
  );
  const studies = cases.flatMap(({ slug, shots }) => {
    const en = caseUrl(slug, "en");
    return locales.map((locale) => ({
      url: caseUrl(slug, locale),
      alternates: { languages: { en, es: caseUrl(slug, "es"), "x-default": en } },
      images: shots.map((shot) => SITE_URL + shot.src[locale]),
    }));
  });
  return [...pages, ...studies];
}
