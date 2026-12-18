import Link from "next/link";
import { CalendarCheck, Search, Check, Car, type LucideIcon } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { BlurFade } from "@/components/ui/blur-fade";
import { PROCESS_STEPS } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Project Details",
  description:
    "Recent work at RT Auto Solutions in St. John's, NL: the services we take on and how each job moves through the shop, from booking to pickup.",
  path: "/project-details",
});

const STEP_ICONS: LucideIcon[] = [CalendarCheck, Search, Check, Car];

export default function ProjectDetailsPage() {
  return (
    <>
      <PageHeader
        label="Project Details"
        title="Recent work, and how a job moves through the shop."
        intro="We are putting together a gallery of recent jobs from our own shop. Photos and job notes will appear here as they are ready. Until then, here is the work we take on and how we look after your vehicle."
      />

      <section className="bg-white py-16 text-[#1a1a1a] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <BlurFade inView>
            <p className="label-mono flex items-center gap-3 text-[#6b6b6b]">
              <span aria-hidden="true" className="inline-block h-px w-7 bg-[#6b6b6b]" />
              What we work on
            </p>
          </BlurFade>
          <BlurFade inView delay={0.06} offset={14}>
            <h2 className="mt-4 max-w-[22ch] font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
              The jobs that come through our bays.
            </h2>
          </BlurFade>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <li key={service.id}>
                <BlurFade inView delay={0.04 * (index % 3)} offset={12} className="h-full">
                  <article className="flex h-full flex-col border border-[#6b6b6b]/30 bg-white p-5 md:p-6">
                    <p className="label-mono text-[#6b6b6b]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-[1.45rem] font-bold leading-[1.15] tracking-[-0.015em] text-[#1a1a1a]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#6b6b6b]">{service.lead}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
                      <Link
                        href={`/quote?service=${encodeURIComponent(service.name)}`}
                        className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                      >
                        Request a quote
                        <span aria-hidden="true">→</span>
                      </Link>
                      <Link
                        href={`/service-details#${service.id}`}
                        className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] underline decoration-[#6b6b6b]/50 underline-offset-4 transition-colors hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                      >
                        Details
                      </Link>
                    </div>
                  </article>
                </BlurFade>
              </li>
            ))}
          </ul>

          <div className="mt-16 border-t border-[#6b6b6b]/25 pt-10 md:mt-20">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-[#6b6b6b]">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-[#6b6b6b]" />
                How a job moves through the shop
              </p>
            </BlurFade>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[index];
                return (
                  <li key={step.n} className="border-t border-[#6b6b6b]/25 pt-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center border border-[#6b6b6b]/35 text-[#1a1a1a]">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                      </span>
                      <span className="label-mono text-[#6b6b6b]">Step {step.n}</span>
                    </div>
                    <h3 className="mt-4 font-display text-[1.45rem] font-bold leading-none tracking-[-0.015em] text-[#1a1a1a]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#6b6b6b]">{step.body}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-12 flex flex-col gap-4 border border-[#6b6b6b]/30 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
            <div className="flex items-start gap-3.5">
              <span className="label-mono mt-0.5 shrink-0 bg-[#1a1a1a] px-2 py-1.5 text-white">
                Note
              </span>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#1a1a1a]">
                <strong className="font-semibold">Job photos are on the way.</strong> We would
                rather show real work from our own shop than stock photos, so this page will grow
                as we photograph recent jobs.
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
            >
              Request a Quote
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
