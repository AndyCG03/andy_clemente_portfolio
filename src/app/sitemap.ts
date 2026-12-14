import type { MetadataRoute } from "next";
import { pageUrls } from "@/lib/seo";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["home", "projects"] as const).flatMap((page) =>
    (["en", "es"] as const).map((locale) => ({
      url: pageUrls[page][locale],
      alternates: { languages: { ...pageUrls[page], "x-default": pageUrls[page].en } },
      ...(page === "home" ? { images: [`${pageUrls.home.en}${profile.photo}`] } : {}),
    })),
  );
}
