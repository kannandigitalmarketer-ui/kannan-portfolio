import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Kannan Digital | Kannan S — Digital Marketing Manager & Performance Specialist",
    template: "%s | Kannan Digital",
  },
  description:
    "Kannan S (Kannan Digital) is a Digital Marketing Manager in Bangalore with 4+ years of combined experience (freelance, operations & training since 2022) and 2+ years of dedicated in-house digital marketing experience across 60+ campaigns and 2,000+ students trained.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Kannan Digital",
    "Kannan S",
    "Digital Marketing Manager Bangalore",
    "Performance Marketing Specialist",
    "Creative Strategist",
    "Meta Ads Specialist",
    "Google Ads Specialist",
    "SEO & Google Business Profile",
    "Lead Generation",
  ],
  openGraph: {
    title: "Kannan Digital | Performance Marketing & Creative Strategy",
    description:
      "4+ years of combined experience (freelance, operations & training since 2022) and 2+ years of dedicated in-house digital marketing across 60+ campaigns and 2,000+ students trained.",
    url: siteConfig.siteUrl,
    siteName: "Kannan Digital",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kannan Digital | Kannan S — Performance Marketing Specialist",
    description:
      "4+ years combined experience & 2+ years dedicated in-house digital marketing in Bangalore — Meta Ads, Google Ads, SEO & creative strategy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.personName,
        alternateName: siteConfig.brandName,
        jobTitle: siteConfig.positioning,
        url: siteConfig.siteUrl,
        image: `${siteConfig.siteUrl}${siteConfig.portraitSrc}`,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangalore",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Performance Marketing",
          "Meta Ads",
          "Google Ads",
          "Search Engine Optimization",
          "Google Business Profile",
          "Social Media Marketing",
          "Lead Generation",
          "Creative Strategy",
        ],
      },
      {
        "@type": "ProfessionalService",
        name: siteConfig.brandName,
        description:
          "Performance marketing, paid advertising, SEO, creative strategy, and lead generation led by Kannan S in Bangalore, India.",
        url: siteConfig.siteUrl,
        areaServed: "India",
        founder: {
          "@type": "Person",
          name: siteConfig.personName,
        },
        email: siteConfig.email,
        telephone: siteConfig.phone,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <SmoothScrollProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <WhatsAppFloat />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
