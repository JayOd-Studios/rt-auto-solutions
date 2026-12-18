import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { BlurFade } from "@/components/ui/blur-fade";
import { PROMISES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "RT Auto Solutions is a local auto repair shop at 61 Baird Place in St. John's, NL. Fast, honest and affordable repair for all makes and models, with a clear price before work starts.",
  path: "/about",
});

const FACTS = [
  { icon: MapPin, label: "Address", value: SITE.address.full, href: SITE.mapUrl, external: true },
  { icon: Phone, label: "Phone", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Clock, label: "Hours", value: "Mon–Fri · 9:00 AM – 6:00 PM · Sat–Sun closed" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        title="A local shop that treats your vehicle like our own."
        intro="RT Auto Solutions is an auto repair shop on Baird Place in St. John's, Newfoundland. We work on all makes and models, and we believe good repair starts with a straight answer."
      />

      <section className="bg-white py-16 text-[#1a1a1a] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <BlurFade inView>
                <p className="label-mono flex items-center gap-3 text-[#6b6b6b]">
                  <span aria-hidden="true" className="inline-block h-px w-7 bg-[#6b6b6b]" />
                  Our shop
                </p>
              </BlurFade>
              <BlurFade inView delay={0.06} offset={14}>
                <h2 className="mt-4 max-w-[22ch] font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
                  Fast, honest and affordable auto repair.
                </h2>
              </BlurFade>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#1a1a1a] md:text-[17px]">
                <p>
                  RT Auto Solutions is an auto repair shop at 61 Baird Place in St. John&apos;s,
                  Newfoundland. We work on all makes and models, from diagnostics and repairs to
                  routine maintenance.
                </p>
                <p>
                  Our approach is simple. We explain what we found, what it needs and what it costs
                  before any work begins. You approve the work and the price before we start, so
                  there are no surprises when you pick up your vehicle.
                </p>
                <p>
                  We also believe you should know what you are paying for. Every service is
                  explained in plain language, and we are glad to answer questions before, during
                  and after the work.
                </p>
                <p>
                  Electrical work is limited to basic electrical diagnostics. Tell us what is
                  happening and we will say plainly whether it is something we can take on.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex h-12 min-h-12 items-center gap-2 border border-[#1a1a1a] bg-[#1a1a1a] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  View Services
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex h-12 min-h-12 items-center gap-2 border border-[#1a1a1a]/30 bg-white px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BlurFade inView delay={0.1} offset={16}>
                <div className="border border-[#6b6b6b]/35 border-t-4 border-t-[#1a1a1a] bg-white px-5 py-6 md:px-7 md:py-7">
                  <h2 className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-[#1a1a1a]">
                    At a glance
                  </h2>
                  <dl className="mt-5 divide-y divide-[#6b6b6b]/25 border-t border-[#6b6b6b]/25">
                    {FACTS.map((fact) => {
                      const Icon = fact.icon;
                      return (
                        <div key={fact.label} className="flex items-start gap-3.5 py-4">
                          <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#6b6b6b]" />
                          <div className="min-w-0">
                            <dt className="label-mono text-[#6b6b6b]">{fact.label}</dt>
                            <dd className="mt-1 text-[15px] leading-relaxed text-[#1a1a1a]">
                              {fact.href ? (
                                <a
                                  href={fact.href}
                                  {...(fact.external
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : {})}
                                  className="break-words underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                                >
                                  {fact.value}
                                </a>
                              ) : (
                                fact.value
                              )}
                            </dd>
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </BlurFade>
            </div>
          </div>

          <div className="mt-16 border-t border-[#6b6b6b]/25 pt-10 md:mt-20">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-[#6b6b6b]">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-[#6b6b6b]" />
                What we promise
              </p>
            </BlurFade>
            <ol className="mt-7 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {PROMISES.map((promise, index) => (
                <li key={promise.title} className="border-t border-[#6b6b6b]/25 pt-6">
                  <div className="flex items-start gap-5">
                    <span className="label-mono mt-1.5 shrink-0 text-[#6b6b6b]" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.3rem,2.2vw,1.7rem)] font-bold leading-[1.15] tracking-[-0.015em] text-[#1a1a1a]">
                        {promise.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-[#6b6b6b] md:text-base">
                        {promise.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
