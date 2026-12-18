import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export const SITE_URL = SITE.siteUrl;
export const OG_IMAGE = `${SITE_URL}assets/og-image.jpg`;
export const OG_IMAGE_ALT = "A mechanic working on a car engine at RT Auto Solutions";

export const DEFAULT_TITLE =
  "RT Auto Solutions | Fast, Honest & Affordable Auto Repair in St. John's, NL";
export const DEFAULT_DESCRIPTION =
  "RT Auto Solutions is an auto repair shop at 61 Baird Place, St. John's, NL. Fast, honest and affordable repair for all makes and models: diagnostics, auto repair, brakes, tires, inspections, air conditioning and preventative maintenance. Open Monday to Friday, 9 AM to 6 PM.";

/** Absolute canonical URL for a route path ("/" or "/about"). */
export function canonicalUrl(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${SITE_URL}${clean}/` : SITE_URL;
}

/** Per-page metadata: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_CA",
      url,
      siteName: SITE.name,
      title: fullTitle,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

/** LocalBusiness (AutoRepair) structured data from confirmed facts only. */
export const localBusinessData = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE_URL}#business`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}assets/rt-auto-logo-on-black.png`,
  image: OG_IMAGE,
  telephone: "+1-709-351-2408",
  email: SITE.email,
  description:
    "Fast, honest and affordable auto repair in St. John's, Newfoundland. Diagnostics and repairs to routine maintenance for all makes and models.",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postal,
    addressCountry: SITE.address.country,
  },
  areaServed: {
    "@type": "City",
    name: "St. John's",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  hasMap: SITE.mapUrl,
  makesOffer: SERVICES.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      provider: { "@id": `${SITE_URL}#business` },
    },
  })),
  slogan: "Fast, honest and affordable auto repair.",
  knowsLanguage: "en-CA",
};
