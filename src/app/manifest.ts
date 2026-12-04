import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chantier+",
    short_name: "Chantier+",
    description: "Suivi de chantier pour les équipes terrain.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F6F8",
    theme_color: "#0F1A2E",
    lang: "fr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
