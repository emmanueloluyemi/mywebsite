import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://digit-studio-three.vercel.app";

  const coreRoutes = [
    "",
    "/work",
    "/inspiration",
    "/services",
    "/about",
    "/process",
    "/faq",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  return coreRoutes;
}
