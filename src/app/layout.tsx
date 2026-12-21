import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes, Jost, Playfair_Display, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { wedding } from "@/config/wedding";
import "./globals.css";

const cinzel = Cinzel({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-great-vibes", display: "swap" });
const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });
const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: wedding.seo.title,
  description: wedding.seo.description,
  keywords: [wedding.bride.name, wedding.groom.name, "wedding invitation", "shubh vivah", "Indian wedding"],
  openGraph: {
    type: "website",
    title: wedding.seo.title,
    description: wedding.seo.description,
    url: siteUrl,
    siteName: `${wedding.bride.name} & ${wedding.groom.name}`,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.seo.title,
    description: wedding.seo.description,
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#FFF8EC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${greatVibes.variable} ${cormorant.variable} ${playfair.variable} ${jost.variable} ${tiro.variable}`}
    >
      <body className="paper-bg">{children}</body>
    </html>
  );
}
