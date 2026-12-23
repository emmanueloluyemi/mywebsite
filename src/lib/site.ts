export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ds.digitstudio.workers.dev"
).replace(/\/+$/, "");

export const SITE_NAME = "DIGIT STUDIO";
export const FOUNDER_NAME = "Emmanuel Oluyemi";
export const CONTACT_EMAIL = "oluyemiemmanuel21@gmail.com";
export const UPWORK_URL = "https://www.upwork.com/freelancers/~01c06bedf0cb7cfed6";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const LOGO_URL = `${SITE_URL}/icon-512.png`;

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}
