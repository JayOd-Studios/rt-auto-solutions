import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { BlurFade } from "@/components/ui/blur-fade";
import { SERVICES } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Service Details",
  description:
    "A closer look at each service at RT Auto Solutions in St. John's, NL: what it covers, the signs you need it, and a direct link to request a quote for that service.",
  path: "/service-details",
});

export default function ServiceDetailsPage() {
  return (
    <>
      <PageHeader
        label="Service Details"
        title="A closer look at each service."
        intro="Open a service below to see what it covers, the signs that point to it, and a direct link to request a quote for it. Each service has its own link you can share."
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {SERVICES.map((service, index) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="inline-flex min-h-11 items-center gap-2 border border-[#c3bcbb]/25 bg-black px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#e8e8e8] transition-colors hover:border-[#c3bcbb] hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
                >
                  <span aria-hidden="true" className="text-[#c3bcbb]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <section className="bg-white py-12 text-[#1a1a1a] md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border-t border-[#6b6b6b]/25 py-10 first:border-t-0 first:pt-0 md:scroll-mt-28 md:py-14"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <BlurFade inView offset={12}>
                    <p className="label-mono flex items-center gap-3 text-[#6b6b6b]">
                      <span aria-hidden="true">Service {String(index + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true" className="inline-block h-px w-6 bg-[#6b6b6b]" />
                      <span className="normal-case tracking-[0.08em]">{service.tag}</span>
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1a1a1a]">
                      {service.name}
                    </h2>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-[#1a1a1a] md:text-lg">
                      {service.lead}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <Link
                        href={`/quote?service=${encodeURIComponent(service.name)}`}
                        className="inline-flex h-12 min-h-12 items-center gap-2 border border-[#1a1a1a] bg-[#1a1a1a] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                      >
                        Request a quote for {service.name}
                        <span aria-hidden="true">→</span>
                      </Link>
                      <a
                        href="#top"
                        className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] underline decoration-[#6b6b6b]/60 underline-offset-4 transition-colors hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                      >
                        Back to top ↑
                      </a>
                    </div>
                  </BlurFade>
                </div>

                <div className="lg:col-span-7">
                  <BlurFade inView delay={0.06} offset={14}>
                    <div className="grid gap-8 border border-[#6b6b6b]/30 bg-white p-5 sm:grid-cols-2 md:p-8">
                      <div>
                        <h3 className="label-mono text-[#6b6b6b]">What it covers</h3>
                        <ul className="mt-4 space-y-3">
                          {service.covers.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] leading-snug text-[#1a1a1a]">
                              <span
                                aria-hidden="true"
                                className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-[#6b6b6b]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="label-mono text-[#6b6b6b]">Signs you need it</h3>
                        <ul className="mt-4 space-y-3">
                          {service.signs.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] leading-snug text-[#1a1a1a]">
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
                  </BlurFade>
                </div>
              </div>
            </article>
          ))}

          <div className="mt-4 flex flex-col gap-4 border border-[#6b6b6b]/30 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
            <div className="flex items-start gap-3.5">
              <span className="label-mono mt-0.5 shrink-0 bg-[#1a1a1a] px-2 py-1.5 text-white">
                Note
              </span>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#1a1a1a]">
                <strong className="font-semibold">Electrical work is limited.</strong> We do basic
                electrical diagnostics only. Tell us what is happening and we will say plainly
                whether it is something we can take on.
              </p>
            </div>
            <Link
              href="/quote?service=Vehicle%20Diagnostics"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
            >
              Ask about your issue
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
