import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url:SITE_URL+'/projects'}, {url:SITE_URL+'/es/proyectos'},
    { url: SITE_URL, changeFrequency: "monthly", priority: 1, alternates: { languages: { es: `${SITE_URL}/es` } } },
    { url: `${SITE_URL}/es`, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: SITE_URL } } },
  ];
}
