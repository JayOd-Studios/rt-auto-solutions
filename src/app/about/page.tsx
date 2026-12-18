import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import ProcessSection from "@/components/site/ProcessSection";
import ContactSection from "@/components/site/ContactSection";
import CtaBand from "@/components/site/CtaBand";
import { BlurFade } from "@/components/ui/blur-fade";
import { asset } from "@/lib/asset";
import { PHOTOS } from "@/lib/photos";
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

const PHOTO_BAND = [
  { key: "shop-lift", label: "The shop", tall: true },
  { key: "hands-engine", label: "Under the hood" },
  { key: "brake-disc", label: "Brakes and inspections" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        title="A local shop that treats your vehicle like our own."
        intro="RT Auto Solutions is an auto repair shop on Baird Place in St. John's, Newfoundland. We work on all makes and models, and we believe good repair starts with a straight answer."
      />

      <section className="section-light py-14 text-[#1a1a1a] md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <BlurFade inView>
                <p className="pill-metal">Our shop</p>
              </BlurFade>
              <BlurFade inView delay={0.06} offset={8}>
                <h2 className="mt-5 max-w-[22ch] font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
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

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/services" className="btn-metal">
                  View Services
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/quote" className="btn-metal-ghost">
                  Request a Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BlurFade inView delay={0.08} offset={10}>
                <div className="card-metal px-5 py-6 md:px-7 md:py-7">
                  <h2 className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-[#1a1a1a]">
                    At a glance
                  </h2>
                  <dl className="mt-5 divide-y divide-[#6b6b6b]/20 border-t border-[#6b6b6b]/20">
                    {FACTS.map((fact) => {
                      const Icon = fact.icon;
                      return (
                        <div key={fact.label} className="flex items-start gap-3.5 py-4">
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white">
                            <Icon aria-hidden="true" className="size-4" />
                          </span>
                          <div className="min-w-0">
                            <dt className="label-mono text-[#6b6b6b]">{fact.label}</dt>
                            <dd className="mt-1 text-[15px] leading-relaxed text-[#1a1a1a]">
                              {fact.href ? (
                                <a
                                  href={fact.href}
                                  {...(fact.external
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : {})}
                                  className="inline-flex min-h-11 items-center break-words underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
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

          {/* Photo band */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
            {PHOTO_BAND.map((item, index) => {
              const photo = PHOTOS[item.key];
              return (
                <BlurFade
                  key={item.key}
                  inView
                  delay={0.05 * index}
                  offset={10}
                  className={item.tall ? "sm:row-span-2" : undefined}
                >
                  <div
                    className={`photo-frame w-full ${
                      item.tall ? "aspect-[4/3] sm:aspect-[4/5] lg:aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={asset(photo.src)}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0)_55%,rgba(6,6,6,0.85)_100%)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                      <p className="pill-metal">{item.label}</p>
                    </div>
                  </div>
                </BlurFade>
              );
            })}
          </div>

          <div className="mt-14 md:mt-20">
            <BlurFade inView>
              <p className="pill-metal">What we promise</p>
            </BlurFade>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2">
              {PROMISES.map((promise, index) => (
                <li key={promise.title}>
                  <BlurFade inView delay={0.04 * (index % 2)} offset={10} className="h-full">
                    <div className="card-metal flex h-full flex-col p-5 md:p-6">
                      <span className="label-mono text-[#6b6b6b]" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 font-display text-[clamp(1.3rem,2.2vw,1.7rem)] font-bold leading-[1.15] tracking-[-0.015em] text-[#1a1a1a]">
                        {promise.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#6b6b6b] md:text-base">
                        {promise.body}
                      </p>
                    </div>
                  </BlurFade>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ProcessSection />
      <ContactSection />
      <CtaBand />
    </>
  );
}
