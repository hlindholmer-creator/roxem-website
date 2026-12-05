import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/JsonLd";
import { defaultLocale, htmlLang } from "@/config/i18n";
import { company, siteUrl } from "@/config/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

/**
 * Typsnitten är självhostade (inga anrop till Google vid bygge eller besök).
 * Latin-delmängderna täcker svenska tecken (å, ä, ö, é).
 * Inter: brödtext, H3 och nedåt, gränssnitt. Poppins: endast H1/H2 (samma typsnitt
 * som Roxems presentationer). Geist Mono: mätvärden, enheter och tekniska etiketter.
 */
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const poppins = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

const geistMono = GeistMono;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.brandName} – Aktiv förvaltning av batterilager`,
    template: `%s | ${company.brandName}`,
  },
  description: company.description,
  applicationName: company.brandName,
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#12251d",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={htmlLang[defaultLocale]} className={`${inter.variable} ${poppins.variable} ${geistMono.variable}`}>
      <body>
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
