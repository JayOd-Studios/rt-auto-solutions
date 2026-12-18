import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import ServicesAccordion from "@/components/site/ServicesAccordion";

/**
 * Home services section: heading + the shared accordion + the electrical-work note.
 * Each service links to the quote page with that service preselected.
 */
export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-light scroll-mt-20 py-16 text-[#1a1a1a] md:scroll-mt-24 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <BlurFade inView>
              <p className="pill-metal">01 — Services</p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={8}>
              <h2
                id="services-heading"
                className="mt-5 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#1a1a1a]"
              >
                Everything your car needs.
                <br />
                <span className="text-metal-dark">One shop.</span>
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.1} offset={8} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-[#6b6b6b] md:text-lg">
              Diagnostics and repairs to routine maintenance, for all makes and models. Open a
              service to see what it covers and the signs that mean you need it.
            </p>
          </BlurFade>
        </div>

        <div className="mt-10 md:mt-14">
          <ServicesAccordion showDetailsLink />
        </div>

        <BlurFade inView delay={0.05} offset={8} className="mt-8">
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
  );
}
