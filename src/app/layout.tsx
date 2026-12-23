import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Script from "next/script";
import {
  CONTACT_EMAIL,
  FOUNDER_NAME,
  LOGO_URL,
  OG_IMAGE_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  UPWORK_URL,
} from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F1D36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website Design, Development & Digital Solutions | DIGIT STUDIO",
    template: "%s | DIGIT STUDIO",
  },
  description:
    "Independent digital solutions studio founded by Emmanuel Oluyemi. Website design, custom development, SEO, Google Business Profile optimisation, branding and AI video for growing businesses.",
  keywords: [
    "website design and development",
    "small business website design",
    "custom website development",
    "website redesign",
    "search engine optimisation",
    "local search optimisation",
    "Google Business Profile optimisation",
    "branding and graphic design",
    "AI video creation",
    "digital solutions for growing businesses",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  verification: {
    google: "Ti3DO3R9Rdn8Ky-FITojXXM-k9hlPZ-Dk2IOkTa57vQ",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: "Website Design, Development & Digital Solutions | DIGIT STUDIO",
    description:
      "Helping business owners get found and build trust online. Thoughtful website design, development, SEO, branding and AI video solutions.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "DIGIT STUDIO — Helping business owners get found and build trust online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design, Development & Digital Solutions | DIGIT STUDIO",
    description:
      "Independent digital solutions studio founded by Emmanuel Oluyemi. Website design, SEO, branding and AI video.",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: LOGO_URL,
        image: OG_IMAGE_URL,
        email: CONTACT_EMAIL,
        founder: {
          "@type": "Person",
          name: FOUNDER_NAME,
          jobTitle: "Founder and Digital Solutions Consultant",
          sameAs: SOCIAL_PROFILES.map((p) => p.href),
        },
        description:
          "Independent creative and digital solutions studio helping businesses strengthen their online presence through website design, development, SEO, branding and AI video creation.",
        areaServed: "Worldwide (remote)",
        serviceType: [
          "Website design and development",
          "Search engine optimisation",
          "Google Business Profile optimisation",
          "Branding and graphic design",
          "AI video and creative production",
          "Digital marketing and social media",
          "Online reputation and review management",
        ],
        sameAs: SOCIAL_PROFILES.map((p) => p.href),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: "en-GB",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en-GB" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-paper text-navy min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {cfToken ? (
          <Script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfToken })}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
