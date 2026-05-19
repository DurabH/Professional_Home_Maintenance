import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site-config";
import { Navbar } from "@/components/layout/navbar";
import { FloatingCTA } from "@/components/layout/floating-cta";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${siteConfig.name} - Best Home Maintenance in ${siteConfig.location}`,
  description: `Top-rated home maintenance services in ${siteConfig.location}. We offer 24/7 AC Repair, Plumbing, Electrical Work, Painting, and Full Renovation. Fast, reliable, and affordable.`,
  keywords: ["Home Maintenance Dubai", "AC Repair Dubai", "Plumber Dubai", "Electrician Dubai", "Painting Services Dubai", "Apartment Renovation Dubai"],
  openGraph: {
    title: siteConfig.name,
    description: `Professional Home Maintenance Services in ${siteConfig.location}. 24/7 Available.`,
    type: "website",
    locale: "en_AE",
  },
  icons: {
    icon: "/plogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <FloatingCTA />
      </body>
    </html>
  );
}
