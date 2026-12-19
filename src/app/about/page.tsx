import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import ContactSection from "@/components/site/ContactSection";
import CtaBand from "@/components/site/CtaBand";
import { PROMISES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About RT Auto Solutions, an auto repair shop at 61 Baird Place in St. John's, NL. All makes and models, a clear price before work starts, and basic electrical diagnostics only.",
  path: "/about",
});

const FACTS = [
  { label: "Address", value: SITE.address.full, href: SITE.mapUrl, external: true },
  { label: "Phone", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Hours", value: "Mon–Fri · 9:00 AM – 6:00 PM · Sat–Sun closed" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About RT Auto Solutions"
        intro="An auto repair shop at 61 Baird Place in St. John's, Newfoundland. We work on all makes and models, and we believe good repair starts with a straight answer."
      />

      <section className="bg-[#f7f7f5] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="display max-w-[16ch] text-[clamp(1.9rem,3.4vw,2.6rem)] text-[#141414]">
                How we work.
              </h2>
              <div className="mt-5 max-w-[62ch] space-y-4 text-[17px] leading-relaxed text-[#2b2e31] md:text-[18px]">
                <p>
                  We work on cars, SUVs and trucks of every make, from diagnostics and repairs to
                  routine maintenance.
                </p>
                <p>
                  We explain what we found, what it needs and what it costs before any work begins.
                  You approve the work and the price before we start, so there are no surprises
                  when you pick up your vehicle.
                </p>
                <p>
                  Every service is explained in plain language, and we are glad to answer questions
                  before, during and after the work.
                </p>
                <p>
                  Electrical work is limited to basic electrical diagnostics. Tell us what is
                  happening and we will say plainly whether it is something we can take on.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/services" className="btn btn-ink">
                  See services
                </Link>
                <Link href="/quote" className="btn btn-line">
                  Get a quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card px-5 py-2 md:px-7">
                <h2 className="sr-only">Shop facts</h2>
                <dl>
                  {FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid gap-1 border-b border-[#c9cdd2] py-4 last:border-b-0 sm:grid-cols-[6rem_1fr] sm:gap-4"
                    >
                      <dt className="text-[14px] font-semibold text-[#55585c]">{fact.label}</dt>
                      <dd className="text-[16px] leading-relaxed text-[#141414]">
                        {fact.href ? (
                          <a
                            href={fact.href}
                            {...(fact.external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className="inline-flex min-h-11 items-center break-words underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
                          >
                            {fact.value}
                          </a>
                        ) : (
                          fact.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* What we promise: plain ruled rows on graphite, no cards */}
          <div className="on-dark mt-12 rounded-[10px] bg-[#1b1d1f] p-6 text-white md:mt-16 md:p-10">
            <h2 className="display text-[clamp(1.8rem,3.2vw,2.5rem)] text-white">
              What we promise.
            </h2>
            <ul className="mt-7 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {PROMISES.map((promise) => (
                <li key={promise.title} className="border-t border-[#c9cdd2]/50 pt-4">
                  <h3 className="display-mid text-[22px] text-white">{promise.title}</h3>
                  <p className="mt-2 max-w-[46ch] text-[16px] leading-relaxed text-[#c9cdd2]">
                    {promise.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection heading="Contact and hours" />
      <CtaBand />
    </>
  );
}
