import type { Metadata } from "next";
import { Inter, Oswald, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

// Condensed display face for poster-style headings (About → Core Values).
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yegtafrica.org"),
  title: {
    default: "YEGT Africa — Empowering Youth. Transforming Governance.",
    template: "%s · YEGT Africa",
  },
  description:
    "YEGT Africa is a youth-led, non-partisan movement building a generation of responsible African youth driving ethical leadership, democratic governance, innovation and sustainable development.",
  keywords: [
    "YEGT Africa",
    "youth empowerment",
    "governance transformation",
    "African youth",
    "leadership development",
    "civic engagement",
  ],
  openGraph: {
    title: "YEGT Africa — Empowering Youth. Transforming Governance.",
    description:
      "A Pan-African youth movement for governance transformation and sustainable development.",
    url: "https://www.yegtafrica.org",
    siteName: "YEGT Africa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YEGT Africa",
    description: "Empowering Youth. Transforming Governance. Building Africa.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} ${oswald.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-green-500 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
