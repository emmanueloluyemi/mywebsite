export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ds.digitstudio.workers.dev"
).replace(/\/+$/, "");

export const SITE_NAME = "DIGIT STUDIO";
export const FOUNDER_NAME = "Emmanuel Oluyemi";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "oluyemiemmanuel21@gmail.com";

export const UPWORK_URL = "https://www.upwork.com/freelancers/~01c06bedf0cb7cfed6";
export const LINKEDIN_URL = "https://linkedin.com/in/emmanueloluyemi";
export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "";
export const GOOGLE_BUSINESS_PROFILE_URL =
  process.env.NEXT_PUBLIC_GBP_URL || "";

export const SOCIAL_PROFILES = [
  { label: "LinkedIn", href: LINKEDIN_URL, verified: true },
  { label: "Upwork", href: UPWORK_URL, verified: true },
  ...(INSTAGRAM_URL
    ? [{ label: "Instagram", href: INSTAGRAM_URL, verified: true }]
    : []),
  ...(GOOGLE_BUSINESS_PROFILE_URL
    ? [
        {
          label: "Google Business Profile",
          href: GOOGLE_BUSINESS_PROFILE_URL,
          verified: true,
        },
      ]
    : []),
];

export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const LOGO_URL = `${SITE_URL}/icon-512.png`;

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}
