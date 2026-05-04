import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QR Studio",
    short_name: "QR Studio",
    description: "Generador de códigos QR estáticos reales, gratis y sin tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F8FB",
    theme_color: "#2563EB",
    lang: "es",
  };
}
