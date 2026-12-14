import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Andy Clemente — Software Engineer & AI Developer",
    short_name: "Andy Clemente",
    description: "Portfolio of Andy Clemente Gago: AI systems, Flutter apps and fullstack products from Mexico City.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: "/Icono.png", sizes: "1024x1024", type: "image/png", purpose: "any" },
    ],
  };
}
