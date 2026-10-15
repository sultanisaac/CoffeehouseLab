import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Coffeehouse Lab | Specialty Coffee Roasters",
    short_name: "Coffeehouse Lab",
    description:
      "Artisanal specialty coffee laboratory featuring curated single-origin beans, precision brewing craft, and serene cafe sanctuaries.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#007042",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
