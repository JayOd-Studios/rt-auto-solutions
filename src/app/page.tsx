import Link from "next/link";
import Hero from "@/components/site/Hero";
import CtaBand from "@/components/site/CtaBand";
import { ServiceLedger } from "@/components/site/ServiceLedger";
import { HOME_FAQS, PROCESS_STEPS } from "@/lib/content";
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

      <section
        id="services"
        aria-labelledby="services-heading"
        className="scroll-mt-24 border-t border-[#c9cdd2] bg-[#f7f7f5] py-12 md:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2
              id="services-heading"
              className="display shrink-0 text-[clamp(2rem,4.2vw,3.1rem)] text-[#141414]"
            >
              Services
            </h2>
            <p className="max-w-[48ch] text-[17px] leading-relaxed text-[#55585c] md:text-[18px]">
              Every job starts with a look at the vehicle. The price is quoted after inspection,
              and no work starts until you approve it.
            </p>
          </div>

          <div className="mt-8 md:mt-10">
            <ServiceLedger />
          </div>

          <p className="mt-6 max-w-[74ch] text-[16px] leading-relaxed text-[#55585c]">
            <strong className="font-semibold text-[#141414]">Electrical work is limited.</strong>{" "}
            We do basic electrical diagnostics only.{" "}
            <Link href="/services" className="link-ink text-[#141414]">
              See all services and what is included
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="process"
        aria-labelledby="process-heading"
        className="on-dark scroll-mt-24 bg-[#1b1d1f] py-12 text-white md:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2
              id="process-heading"
              className="display shrink-0 text-[clamp(2rem,4.2vw,3.1rem)] text-white"
            >
              How a job goes.
            </h2>
            <p className="max-w-[48ch] text-[17px] leading-relaxed text-[#c9cdd2] md:text-[18px]">
              Four steps, from your first call to pickup. You know what is happening at each one,
              and nothing moves forward without your approval.
            </p>
          </div>

          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {PROCESS_STEPS.map((step) => (
              <li key={step.n} className="border-t-2 border-white/80 pt-4">
                <span className="display block text-[44px] leading-none text-white" aria-hidden="true">
                  {step.n}
                </span>
                <h3 className="display-mid mt-3 text-[24px] text-white">{step.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#c9cdd2]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 bg-[#f7f7f5] py-12 md:py-16"
      >
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 md:grid-cols-12 md:gap-10 md:px-8">
          <div className="md:col-span-4">
            <h2
              id="faq-heading"
              className="display text-[clamp(2rem,4vw,2.9rem)] text-[#141414]"
            >
              Questions
            </h2>
            <p className="mt-3 max-w-[36ch] text-[17px] leading-relaxed text-[#55585c]">
              Plain answers about hours, prices and what we take on. Anything else, call the shop.
            </p>
          </div>
          <div className="faq border-t border-[#c9cdd2] md:col-span-8">
            {HOME_FAQS.map((item) => (
              <details key={item.q} className="border-b border-[#c9cdd2]">
                <summary>
                  <span className="text-[18px] font-semibold text-[#141414] md:text-[19px]">
                    {item.q}
                  </span>
                  <span className="faq-mark" aria-hidden="true" />
                </summary>
                <p className="max-w-[65ch] pb-5 text-[16px] leading-relaxed text-[#55585c]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <noscript>
        <div style={{ padding: "1rem", background: "#1b1d1f", color: "#ffffff" }}>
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
