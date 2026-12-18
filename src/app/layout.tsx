import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Anton, Barlow, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow({
  variable: "--font-barlow",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://jayod-studios.github.io/rt-auto-solutions/";
const OG_IMAGE = `${SITE_URL}images/og-image.jpg`;
const DESCRIPTION =
  "RT Auto Solutions is an auto repair shop at 61 Baird Place, St. John's, NL. Fast, honest and affordable repair for all makes and models: diagnostics, auto repair, brakes, tires, inspections, air conditioning and preventative maintenance. Open Monday to Friday, 9 AM to 6 PM.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "RT Auto Solutions | Fast, Honest & Affordable Auto Repair in St. John's, NL",
  description: DESCRIPTION,
  applicationName: "RT Auto Solutions",
  keywords: [
    "auto repair St. John's",
    "car repair St. John's NL",
    "vehicle diagnostics",
    "brakes",
    "tires",
    "oil change",
    "air conditioning repair",
    "vehicle inspection",
    "RT Auto Solutions",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: "RT Auto Solutions",
    title: "RT Auto Solutions | Fast, Honest & Affordable Auto Repair",
    description:
      "Diagnostics and repairs to routine maintenance for all makes and models in St. John's, NL. Fair, upfront pricing and every service explained clearly.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "A mechanic repairing a vehicle in the RT Auto Solutions workshop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RT Auto Solutions | Fast, Honest & Affordable Auto Repair",
    description:
      "Auto repair in St. John's, NL. Diagnostics, repairs, brakes, tires, inspections, A/C and maintenance for all makes and models.",
    images: [OG_IMAGE],
  },
  icons: {
    icon: [{ url: `${SITE_URL}favicon.svg`, type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#121211",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-CA"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${barlow.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
