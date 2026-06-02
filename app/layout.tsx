import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AmbientCanvas from "@/components/atmosphere/AmbientCanvas";
import CustomCursor from "@/components/atmosphere/CustomCursor";
import CinematicIntro from "@/components/atmosphere/CinematicIntro";
import AltitudeIndicator from "@/components/atmosphere/AltitudeIndicator";
import SpotlightLayer from "@/components/atmosphere/SpotlightLayer";
import FilmGrain from "@/components/atmosphere/FilmGrain";
import SmoothScroll from "@/components/atmosphere/SmoothScroll";
import ChapterRail from "@/components/atmosphere/ChapterRail";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Btelaya 1850 — Mountain Farm, Restaurant & Nature Stays in Ehden, Lebanon",
  description:
    "Discover Btelaya 1850: a luxury farm retreat, restaurant, and nature stays at 1850m altitude in Ehden, Lebanon. Stay in tents or bungalows, dine farm-to-table, and breathe the mountain air.",
  keywords: [
    "Btelaya 1850",
    "Ehden",
    "Lebanon",
    "glamping",
    "farm restaurant",
    "mountain retreat",
    "luxury camping",
    "tents",
    "bungalows",
    "farm to table",
    "nature stays",
    "Btelaya",
  ],
  openGraph: {
    title: "Btelaya 1850 — A Mountain Escape in Ehden, Lebanon",
    description:
      "Farm dining, quiet nights, and nature at 1850m. A refined retreat in the heart of Ehden's natural landscape.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream text-charcoal antialiased">
        {/* ── Smooth scroll (Lenis) takes over native scrolling ── */}
        <SmoothScroll />

        {/* ── Ambient atmosphere layers (z 2–5, behind content) ── */}
        <SpotlightLayer />
        <AmbientCanvas />
        <FilmGrain />

        {/* ── Cinematic intro (z 200, top-most) ── */}
        <CinematicIntro />

        {/* ── Custom cursor (z 120, always on top of content) ── */}
        <CustomCursor />

        {/* ── Chapter rail — left edge, dominant navigation ── */}
        <ChapterRail />

        {/* ── Scroll-reactive altitude meter (z 40, right edge) ── */}
        <AltitudeIndicator />

        {/* ── Page chrome ── */}
        <Header />
        <main className="relative z-[10]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
