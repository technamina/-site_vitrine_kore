import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { IntroScreen } from "@/components/intro-screen";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "KÔRÉ — L'élégance se façonne à la main",
  description: "Découvrez KÔRÉ, maison de chaussures artisanales au style intemporel, imaginée à Bamako.",
  metadataBase: new URL("https://kore.example"),
  openGraph: {
    title: "KÔRÉ — L'élégance se façonne à la main",
    description: "L'artisanat malien, le style intemporel.",
    type: "website",
    locale: "fr_FR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <SmoothScroll />
        <IntroScreen />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}