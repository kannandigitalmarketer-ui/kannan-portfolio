import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Kannan Digital | Kannan S — Performance Marketing Manager in Bangalore",
  description:
    "Kannan S (Kannan Digital) is a Digital Marketing Manager in Bangalore with 4+ years of experience, 60+ campaigns, 13M+ ad impressions, and 2,000+ students trained across Meta Ads, Google Ads, SEO & Creative Strategy.",
  keywords: [
    "Kannan Digital",
    "Kannan S",
    "Digital Marketing Manager Bangalore",
    "Performance Marketing Specialist",
    "Meta Ads Specialist Bangalore",
    "Google Ads Specialist",
    "SEO Consultant Bangalore",
    "Lead Generation",
  ],
  openGraph: {
    title: "Kannan Digital — Performance Marketing & Growth Leadership",
    description:
      "60+ campaigns managed, 13M+ ad impressions delivered, and full-funnel growth systems across Meta Ads, Google Search, SEO & Reels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
