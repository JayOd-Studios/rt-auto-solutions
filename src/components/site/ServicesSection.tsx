"use client";

import { useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, type Variants } from "motion/react";
import { Plus } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/services";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const rowVariants: Variants = {
  closed: { opacity: 0, y: 12 },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const listVariants: Variants = {
  closed: {},
  open: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const spotlightStyle = {
  "--spotlight-card-surface": "#161514",
  "--spotlight-card-border": "rgba(242, 238, 230, 0.16)",
  "--spotlight-card-shadow": "none",
} as CSSProperties;

/**
 * EFFECTS:
 *  - "Row Rise": GSAP ScrollTrigger lifts each service row into place with a short stagger.
 *  - "Service Spotlight": React Bits SpotlightCard tracks the cursor across each row.
 *  - "Accordion Drop": shadcn/base-ui Accordion opens the panel; Motion rotates the
 *    plus icon and staggers the detail content in.
 */
export default function ServicesSection({
  onRequestQuote,
}: {
  onRequestQuote: (serviceName: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]");
        gsap.fromTo(
          rows,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-bone py-20 text-ink md:scroll-mt-24 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-orange-ink">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-orange-ink" />
                01 — Services
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="services-heading"
                className="mt-4 font-display text-[clamp(2.4rem,6.2vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.004em] text-ink"
              >
                Everything your car needs.
                <br />
                <span className="text-orange-ink">One shop.</span>
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.12} offset={14} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-muted-light md:text-lg">
              Diagnostics and repairs to routine maintenance, for all makes and models. Open a
              service to see what it covers and the signs that mean you need it.
            </p>
          </BlurFade>
        </div>

        <div ref={listRef} className="mt-10 md:mt-14">
          <Accordion
            multiple={false}
            value={openId ? [openId] : []}
            onValueChange={(value) => {
              const next = (value as string[] | undefined) ?? [];
              setOpenId(next[0] ?? null);
            }}
            className="flex flex-col gap-3"
          >
            {SERVICES.map((service, index) => {
              const isOpen = openId === service.id;
              const number = String(index + 1).padStart(2, "0");

              return (
                <div key={service.id} data-service-row>
                  <SpotlightCard
                    theme="dark"
                    spotlightColor="#ff5a1a"
                    intensity={0.26}
                    borderGlow={0.95}
                    proximity={70}
                    smoothing={0.25}
                    className="rounded-none! bg-coal! p-0!"
                    style={spotlightStyle}
                  >
                    <AccordionItem value={service.id} className="border-b-0">
                      <div className="flex items-stretch">
                        <AccordionTrigger className="group/row-trigger flex min-h-[80px] flex-1 items-center gap-4 rounded-none! px-5 py-5 text-left hover:no-underline focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-inset md:gap-6 md:px-8 md:py-7 [&_[data-slot=accordion-trigger-icon]]:hidden">
                          <span className="label-mono w-6 shrink-0 text-orange md:w-9" aria-hidden="true">
                            {number}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-[clamp(1.7rem,4.2vw,3.3rem)] uppercase leading-[0.95] tracking-[0.005em] text-bone transition-colors duration-200 group-hover/row-trigger:text-orange">
                              {service.name}
                            </span>
                            <span className="mt-2 block font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-orange-soft md:text-[11px]">
                              {service.tag}
                            </span>
                          </span>
                          <motion.span
                            aria-hidden="true"
                            initial={false}
                            animate={{
                              rotate: isOpen ? 45 : 0,
                              backgroundColor: isOpen ? "#ff5a1a" : "rgba(0,0,0,0)",
                              color: isOpen ? "#161513" : "#f2eee6",
                              borderColor: isOpen ? "#ff5a1a" : "rgba(242,238,230,0.28)",
                            }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="grid size-11 shrink-0 place-items-center border"
                          >
                            <Plus className="size-5" strokeWidth={2} />
                          </motion.span>
                        </AccordionTrigger>

                        <a
                          href="#quote"
                          onClick={() => onRequestQuote(service.name)}
                          aria-label={`Request a quote for ${service.name}`}
                          className={cn(
                            buttonVariants({ size: "lg" }),
                            "my-auto mr-8 hidden h-11 min-h-11 shrink-0 items-center gap-1.5 rounded-none bg-bone px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-orange hover:text-ink focus-visible:ring-2 focus-visible:ring-orange lg:inline-flex",
                          )}
                        >
                          Request quote
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>

                      <AccordionContent className="px-5 pb-0! md:px-8">
                        <motion.div
                          initial="closed"
                          animate={isOpen ? "open" : "closed"}
                          variants={listVariants}
                          className="border-t border-bone/12 pb-7 pr-1 pt-6 md:pl-[3.75rem]"
                        >
                          <motion.p
                            variants={rowVariants}
                            className="max-w-2xl text-base leading-relaxed text-bone md:text-lg"
                          >
                            {service.lead}
                          </motion.p>

                          <div className="mt-6 grid gap-7 md:grid-cols-2 md:gap-10">
                            <motion.div variants={rowVariants}>
                              <h4 className="label-mono text-orange">What it covers</h4>
                              <ul className="mt-3 space-y-2.5">
                                {service.covers.map((item) => (
                                  <li
                                    key={item}
                                    className="flex gap-3 text-[15px] leading-snug text-[#e0dbd1]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-orange"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>

                            <motion.div variants={rowVariants}>
                              <h4 className="label-mono text-orange">Signs you need it</h4>
                              <ul className="mt-3 space-y-2.5">
                                {service.signs.map((item) => (
                                  <li
                                    key={item}
                                    className="flex gap-3 text-[15px] leading-snug text-[#e0dbd1]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-bone/40"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          </div>

                          <motion.div
                            variants={rowVariants}
                            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"
                          >
                            <a
                              href="#quote"
                              onClick={() => onRequestQuote(service.name)}
                              className={cn(
                                buttonVariants({ size: "lg" }),
                                "group h-12 min-h-12 items-center gap-2 rounded-none bg-orange px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-bone hover:text-ink focus-visible:ring-2 focus-visible:ring-bone",
                              )}
                            >
                              Request a quote for {service.name}
                              <span
                                aria-hidden="true"
                                className="transition-transform duration-200 group-hover:translate-x-1"
                              >
                                →
                              </span>
                            </a>
                            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-dark">
                              This service is preselected on the form
                            </p>
                          </motion.div>
                        </motion.div>
                      </AccordionContent>
                    </AccordionItem>
                  </SpotlightCard>
                </div>
              );
            })}
          </Accordion>
        </div>

        <BlurFade inView delay={0.05} offset={14} className="mt-8">
          <div className="flex flex-col gap-4 border border-ink/20 bg-bone-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
            <div className="flex items-start gap-3.5">
              <span className="label-mono mt-0.5 shrink-0 bg-ink px-2 py-1.5 text-bone">
                Note
              </span>
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink">
                <strong className="font-semibold">Electrical work is limited.</strong> We do basic
                electrical diagnostics only. Tell us what is happening and we will say plainly
                whether it is something we can take on.
              </p>
            </div>
            <a
              href="#quote"
              onClick={() => onRequestQuote("Vehicle Diagnostics")}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-orange-ink underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-ink"
            >
              Ask about your issue
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
