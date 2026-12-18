import Hero from "@/components/site/Hero";
import TickerStrip from "@/components/site/TickerStrip";
import ServicesSection from "@/components/site/ServicesSection";
import WhySection from "@/components/site/WhySection";
import ProcessSection from "@/components/site/ProcessSection";
import CtaBand from "@/components/site/CtaBand";
import { HOURS, SITE } from "@/lib/site";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, localBusinessData, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Only real facts: name, address, phone, email, hours and services. No ratings or prices.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
      <Hero />
      <TickerStrip />
      <ServicesSection />
      <WhySection />
      <ProcessSection />
      <CtaBand />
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
