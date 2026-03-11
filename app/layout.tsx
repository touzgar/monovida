import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import Providers from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MONOVIDA — Artisan Glass Jars & Natural Preserves",
  description:
    "Discover MONOVIDA's curated collection of artisan glass jars — raw honey, organic jams, chocolate spreads, and premium oils. Handcrafted. Pure. Natural.",
  keywords: ["honey", "jam", "artisan", "glass jar", "preserve", "organic", "monovida"],
  openGraph: {
    title: "MONOVIDA — Une Vie. Savourez-la.",
    description:
      "Artisan glass jars filled with raw honey, organic jams & premium spreads. Shop the new collection.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
