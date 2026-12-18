import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Search, Check, Car, type LucideIcon } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { BlurFade } from "@/components/ui/blur-fade";
import { asset } from "@/lib/asset";
import { PHOTOS } from "@/lib/photos";
import { PROCESS_STEPS, WORK_GALLERY } from "@/lib/content";
import { ELECTRICAL_SERVICE, SERVICES } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Project Details",
  description:
    "Recent work at RT Auto Solutions in St. John's, NL: the services we take on and how each job moves through the shop, from booking to pickup.",
  path: "/project-details",
});

const STEP_ICONS: LucideIcon[] = [CalendarCheck, Search, Check, Car];

const WORK_CARDS = [
  ...SERVICES.map((service) => ({
    id: service.id,
    name: service.name,
    lead: service.lead,
    detailsHref: `/service-details#${service.id}`,
  })),
  {
    id: ELECTRICAL_SERVICE.id,
    name: ELECTRICAL_SERVICE.name,
    lead: ELECTRICAL_SERVICE.lead,
    detailsHref: "/service-details#electrical",
  },
];

export default function ProjectDetailsPage() {
  return (
    <>
      <PageHeader
        label="Project Details"
        title="Recent work, and how a job moves through the shop."
        intro="The kinds of jobs that come through our bays, and the four steps every vehicle goes through, from the first call to pickup."
      />

      <section className="section-light py-14 text-[#1a1a1a] md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <BlurFade inView>
            <p className="pill-metal">In the shop</p>
          </BlurFade>
          <BlurFade inView delay={0.06} offset={8}>
            <h2 className="mt-5 max-w-[24ch] font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
              The work we take on, bay by bay.
            </h2>
          </BlurFade>
          <BlurFade inView delay={0.1} offset={8}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6b6b6b]">
              Photos show the kind of work we do at the shop. Ask us at the counter and we will be
              glad to walk you through what your vehicle needs.
            </p>
          </BlurFade>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_GALLERY.map((item, index) => {
              const photo = PHOTOS[item.photo];
              return (
                <li key={item.label}>
                  <BlurFade inView delay={0.04 * (index % 4)} offset={10} className="h-full">
                    <figure className="card-metal flex h-full flex-col overflow-hidden p-3">
                      <div className="photo-frame aspect-[4/3] w-full rounded-[1.15rem]">
                        <Image
                          src={asset(photo.src)}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="flex flex-1 flex-col px-2 pb-2 pt-4">
                        <span className="pill-metal self-start">{item.label}</span>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#6b6b6b]">{item.note}</p>
                      </figcaption>
                    </figure>
                  </BlurFade>
                </li>
              );
            })}
          </ul>

          <div className="mt-16 md:mt-20">
            <BlurFade inView>
              <p className="pill-metal">What we work on</p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={8}>
              <h2 className="mt-5 max-w-[24ch] font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
                Eight ways we can help.
              </h2>
            </BlurFade>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORK_CARDS.map((card, index) => (
                <li key={card.id}>
                  <BlurFade inView delay={0.04 * (index % 4)} offset={10} className="h-full">
                    <article className="card-metal flex h-full flex-col p-5 md:p-6">
                      <p className="label-mono text-[#6b6b6b]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-3 font-display text-[1.4rem] font-bold leading-[1.15] tracking-[-0.015em] text-[#1a1a1a]">
                        {card.name}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#6b6b6b]">{card.lead}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
                        <Link
                          href={`/quote?service=${encodeURIComponent(card.name)}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                        >
                          Request a quote
                          <span aria-hidden="true">→</span>
                        </Link>
                        <Link
                          href={card.detailsHref}
                          className="inline-flex min-h-11 items-center rounded-full font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b] underline decoration-[#6b6b6b]/50 underline-offset-4 transition-colors hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                        >
                          Details
                        </Link>
                      </div>
                    </article>
                  </BlurFade>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 md:mt-20">
            <BlurFade inView>
              <p className="pill-metal">How a job moves through the shop</p>
            </BlurFade>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[index];
                return (
                  <li key={step.n}>
                    <BlurFade inView delay={0.04 * index} offset={10} className="h-full">
                      <div className="card-metal flex h-full flex-col p-5 md:p-6">
                        <div className="flex items-center gap-3">
                          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white">
                            <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                          </span>
                          <span className="label-mono text-[#6b6b6b]">Step {step.n}</span>
                        </div>
                        <h3 className="mt-4 font-display text-[1.45rem] font-bold leading-none tracking-[-0.015em] text-[#1a1a1a]">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#6b6b6b]">{step.body}</p>
                      </div>
                    </BlurFade>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
