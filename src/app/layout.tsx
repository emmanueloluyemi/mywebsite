import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://digit-studio-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DIGIT STUDIO | Creative and Digital Solutions by Emmanuel Oluyemi",
    template: "%s | DIGIT STUDIO",
  },
  description:
    "Thoughtful digital solutions for businesses looking to strengthen their online presence, communicate their value and create better experiences for their customers.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "DIGIT STUDIO",
    title: "DIGIT STUDIO | Helping business owners get found and build trust online",
    description:
      "Independent creative and digital solutions studio founded by Emmanuel Oluyemi. Consultative strategy, web design, branding, creative video and curated digital inspiration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DIGIT STUDIO | Emmanuel Oluyemi",
    description:
      "Thoughtful digital solutions for businesses looking to strengthen their online presence and communicate their value.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "DIGIT STUDIO",
    url: siteUrl,
    email: "oluyemiemmanuel21@gmail.com",
    founder: {
      "@type": "Person",
      name: "Emmanuel Oluyemi",
      jobTitle: "Founder and Digital Solutions Consultant",
    },
    description:
      "DIGIT STUDIO helps businesses identify and solve digital challenges through thoughtful strategy, creative execution and practical digital solutions.",
    sameAs: ["https://www.upwork.com/freelancers/~01c06bedf0cb7cfed6"],
  };

  return (
    <html lang="en-GB" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-paper text-navy min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
