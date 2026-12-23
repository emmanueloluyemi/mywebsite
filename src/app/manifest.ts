import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DIGIT STUDIO",
    short_name: "DIGIT STUDIO",
    description:
      "Independent digital solutions studio founded by Emmanuel Oluyemi. Website design, development, SEO, branding and AI video services.",
    start_url: "/",
    display: "standalone",
    background_color: "#0F1D36",
    theme_color: "#0F1D36",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
