import SiteShell from "@/components/site/SiteShell";
import { SITE, HOURS } from "@/lib/site";
import { SERVICES } from "@/lib/services";

const SITE_URL = SITE.siteUrl;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE_URL}#business`,
  name: SITE.name,
  url: SITE_URL,
  telephone: "+1-709-351-2408",
  email: SITE.email,
  image: `${SITE_URL}images/og-image.jpg`,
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Only real facts: name, address, phone, email, hours and services. No ratings or prices.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteShell />
      <noscript>
        <div style={{ padding: "1rem", textAlign: "center", background: "#060606", color: "#ffffff" }}>
          <p>
            RT Auto Solutions — {SITE.address.full}. Phone: {SITE.phoneDisplay}. Email: {SITE.email}.
          </p>
          <p>
            Hours:{" "}
            {HOURS.filter((day) => !day.closed)
              .map((day) => day.name)
              .join(", ")}{" "}
            — 9:00 AM to 6:00 PM.
          </p>
        </div>
      </noscript>
    </>
  );
}
