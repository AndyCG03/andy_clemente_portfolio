import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // The repo root also has a package-lock (legacy Express site); pin the app root here.
  turbopack: { root: path.resolve(__dirname) },
  poweredByHeader: false,
  // One root layout per locale → a single app-wide 404 needs global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        // Brand assets and the CV rarely change — let browsers/CDNs cache them.
        source: "/:file(Logo.png|Icono.png|og-es.jpg|og-en.jpg|Andy_Clemente_Cota.pdf|Andy_Clemente_CV.pdf|Andy_Clemente_CV_ES.pdf)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/casos/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
