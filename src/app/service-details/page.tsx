import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { BlurFade } from "@/components/ui/blur-fade";
import { asset } from "@/lib/asset";
import { PHOTOS, SERVICE_PHOTO } from "@/lib/photos";
import { ELECTRICAL_SERVICE, SERVICES } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Service Details",
  description:
    "A closer look at each service at RT Auto Solutions in St. John's, NL: what it covers, the signs you need it, and a direct link to request a quote for that service.",
  path: "/service-details",
});

export default function ServiceDetailsPage() {
  const electricalPhoto = PHOTOS[SERVICE_PHOTO.electrical];

  return (
    <>
      <PageHeader
        label="Service Details"
        title="A closer look at each service."
        intro="What each service covers and the signs that point to it. Every service has its own link, and the quote button opens the form with that service ready to go."
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {SERVICES.map((service, index) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c3bcbb]/25 bg-black/50 px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#e8e8e8] transition-colors hover:border-[#c3bcbb] hover:bg-[linear-gradient(180deg,#f2f2f2_0%,#c3bcbb_55%,#8a8a8a_100%)] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
                >
                  <span aria-hidden="true" className="text-[#c3bcbb]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {service.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#electrical"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c3bcbb]/25 bg-black/50 px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#e8e8e8] transition-colors hover:border-[#c3bcbb] hover:bg-[linear-gradient(180deg,#f2f2f2_0%,#c3bcbb_55%,#8a8a8a_100%)] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
              >
                <span aria-hidden="true" className="text-[#c3bcbb]">
                  08
                </span>
                Basic Electrical Diagnostics
              </a>
            </li>
          </ul>
        </nav>
      </PageHeader>

      <section className="section-light py-12 text-[#1a1a1a] md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col gap-8">
            {SERVICES.map((service, index) => {
              const photo = PHOTOS[SERVICE_PHOTO[service.id]];
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="card-metal scroll-mt-24 overflow-hidden md:scroll-mt-28"
                >
                  {/* Photo header */}
                  <div className="relative h-52 w-full overflow-hidden sm:h-60 md:h-64">
                    <Image
                      src={asset(photo.src)}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1200px) 1200px, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0.15)_0%,rgba(6,6,6,0.55)_55%,rgba(6,6,6,0.94)_100%)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="pill-metal">
                          Service {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="pill-outline normal-case tracking-[0.06em]">
                          {service.tag}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                        {service.name}
                      </h2>
                    </div>
                  </div>

                  <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <p className="max-w-md text-base leading-relaxed text-[#1a1a1a] md:text-lg">
                        {service.lead}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <Link
                          href={`/quote?service=${encodeURIComponent(service.name)}`}
                          aria-label={`Request a quote for ${service.name}`}
                          className="btn-metal h-11 min-h-11 px-5"
                        >
                          Request a quote
                          <span aria-hidden="true">→</span>
                        </Link>
                        <a
                          href="#top"
                          className="inline-flex min-h-11 items-center rounded-full font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] underline decoration-[#6b6b6b]/60 underline-offset-4 transition-colors hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                        >
                          Back to top ↑
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <div className="grid gap-8 sm:grid-cols-2">
                        <div>
                          <h3 className="label-mono text-[#6b6b6b]">What it covers</h3>
                          <ul className="mt-4 space-y-3">
                            {service.covers.map((item) => (
                              <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a1a1a]">
                                <span
                                  aria-hidden="true"
                                  className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white"
                                >
                                  <Check className="size-2.5" strokeWidth={3} />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="label-mono text-[#6b6b6b]">Signs you need it</h3>
                          <ul className="mt-4 space-y-3">
                            {service.signs.map((item) => (
                              <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a1a1a]">
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-[#6b6b6b]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Basic electrical diagnostics */}
            <article id="electrical" className="card-metal scroll-mt-24 overflow-hidden md:scroll-mt-28">
              <div className="relative h-52 w-full overflow-hidden sm:h-60 md:h-64">
                <Image
                  src={asset(electricalPhoto.src)}
                  alt={electricalPhoto.alt}
                  fill
                  sizes="(min-width: 1200px) 1200px, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0.15)_0%,rgba(6,6,6,0.55)_55%,rgba(6,6,6,0.94)_100%)]"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="pill-metal">Service 08</span>
                    <span className="pill-outline normal-case tracking-[0.06em]">
                      {ELECTRICAL_SERVICE.tag}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                    {ELECTRICAL_SERVICE.name}
                  </h2>
                </div>
              </div>

              <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <p className="max-w-md text-base leading-relaxed text-[#1a1a1a] md:text-lg">
                    {ELECTRICAL_SERVICE.lead}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      href={`/quote?service=${encodeURIComponent(ELECTRICAL_SERVICE.name)}`}
                      aria-label={`Request a quote for ${ELECTRICAL_SERVICE.name}`}
                      className="btn-metal h-11 min-h-11 px-5"
                    >
                      Request a quote
                      <span aria-hidden="true">→</span>
                    </Link>
                    <a
                      href="#top"
                      className="inline-flex min-h-11 items-center rounded-full font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] underline decoration-[#6b6b6b]/60 underline-offset-4 transition-colors hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                    >
                      Back to top ↑
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="label-mono text-[#6b6b6b]">What it covers</h3>
                      <ul className="mt-4 space-y-3">
                        {ELECTRICAL_SERVICE.covers.map((item) => (
                          <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a1a1a]">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white"
                            >
                              <Check className="size-2.5" strokeWidth={3} />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="label-mono text-[#6b6b6b]">Signs you need it</h3>
                      <ul className="mt-4 space-y-3">
                        {ELECTRICAL_SERVICE.signs.map((item) => (
                          <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a1a1a]">
                            <span
                              aria-hidden="true"
                              className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-[#6b6b6b]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <BlurFade inView offset={8} className="mt-8">
            <div className="card-metal flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
              <div className="flex items-start gap-3.5">
                <span className="pill-metal shrink-0">Note</span>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[#1a1a1a]">
                  <strong className="font-semibold">Electrical work is limited.</strong> We do basic
                  electrical diagnostics only. Tell us what is happening and we will say plainly
                  whether it is something we can take on.
                </p>
              </div>
              <Link
                href="/quote?service=Basic%20Electrical%20Diagnostics"
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
              >
                Ask about your issue
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
