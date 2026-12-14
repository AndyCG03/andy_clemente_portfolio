import type { MetadataRoute } from "next";
import { pageUrls } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return (["home", "projects"] as const).flatMap((page) =>
    (["en", "es"] as const).map((locale) => ({
      url: pageUrls[page][locale],
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? (locale === "en" ? 1 : 0.9) : 0.8,
      alternates: { languages: { ...pageUrls[page], "x-default": pageUrls[page].en } },
      ...(page === "home" ? { images: [`${pageUrls.home.en}/retrato.png`] } : {}),
    })),
  );
}
