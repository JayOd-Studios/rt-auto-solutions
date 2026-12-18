"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/animate-ui/components/radix/accordion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/services";

/** Overdamped spring: weighted and solid, no bounce or wobble. */
const ACCORDION_SPRING = { type: "spring" as const, stiffness: 300, damping: 40, mass: 1 };

const spotlightStyle = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "rgba(52, 44, 38, 0.14)",
  "--spotlight-card-shadow": "none",
} as CSSProperties;

/**
 * EFFECT: "Service Accordion" — Animate UI accordion (Radix + Motion). The panel opens
 * on a damped height spring and the chevron turns on the same spring. Rows use React
 * Bits SpotlightCard for a blue cursor spotlight. BlurFade carries the section entrance.
 */
export default function ServicesSection({
  onRequestQuote,
}: {
  onRequestQuote: (serviceName: string) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const spring = reduceMotion ? { duration: 0 } : ACCORDION_SPRING;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-white py-20 text-ink md:scroll-mt-24 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-accent">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-accent" />
                01 — Services
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="services-heading"
                className="mt-4 font-display text-[clamp(2.4rem,6.2vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.004em] text-heading"
              >
                Everything your car needs.
                <br />
                <span className="text-accent">One shop.</span>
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

        <div className="mt-10 md:mt-14">
          <Accordion
            type="single"
            collapsible
            value={openId ?? ""}
            onValueChange={(value) => setOpenId((value as string) || null)}
            className="flex flex-col gap-3"
          >
            {SERVICES.map((service, index) => {
              const isOpen = openId === service.id;
              const number = String(index + 1).padStart(2, "0");

              return (
                <SpotlightCard
                  key={service.id}
                  theme="light"
                  spotlightColor="#1e88e5"
                  intensity={0.16}
                  borderGlow={0.9}
                  proximity={70}
                  smoothing={0.25}
                  className="rounded-none! p-0!"
                  style={spotlightStyle}
                >
                  <AccordionItem value={service.id} className="border-b-0">
                    <div className="flex items-stretch [&>[data-slot=accordion-header]]:flex-1">
                      <AccordionTrigger
                        showArrow={false}
                        className="group/row-trigger min-h-[80px] flex-1 items-center gap-4 rounded-none! px-5 py-5 text-left hover:no-underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset md:gap-6 md:px-8 md:py-7"
                      >
                        <span className="label-mono w-6 shrink-0 text-accent md:w-9" aria-hidden="true">
                          {number}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-[clamp(1.7rem,4.2vw,3.3rem)] uppercase leading-[0.95] tracking-[0.005em] text-heading transition-colors duration-200 group-hover/row-trigger:text-accent">
                            {service.name}
                          </span>
                          <span className="mt-2 block font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-muted-light md:text-[11px]">
                            {service.tag}
                          </span>
                        </span>
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            rotate: isOpen ? 180 : 0,
                            backgroundColor: isOpen ? "#1565c0" : "#ffffff",
                            color: isOpen ? "#ffffff" : "#1565c0",
                            borderColor: isOpen ? "#1565c0" : "rgba(52, 44, 38, 0.22)",
                          }}
                          transition={spring}
                          className="grid size-11 shrink-0 place-items-center border"
                        >
                          <ChevronDown className="size-5" strokeWidth={2} />
                        </motion.span>
                      </AccordionTrigger>

                      <a
                        href="#quote"
                        onClick={() => onRequestQuote(service.name)}
                        aria-label={`Request a quote for ${service.name}`}
                        className={cn(
                          buttonVariants({ size: "lg" }),
                          "my-auto mr-8 hidden h-11 min-h-11 shrink-0 items-center gap-1.5 rounded-none bg-accent px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-dark hover:text-white focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 lg:inline-flex",
                        )}
                      >
                        Request quote
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>

                    <AccordionContent
                      className="px-5 pb-0 text-base md:px-8"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={spring}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="border-t border-ink/12 pb-7 pr-1 pt-6 md:pl-[3.75rem]">
                        <p className="max-w-2xl text-base leading-relaxed text-ink md:text-lg">
                          {service.lead}
                        </p>

                        <div className="mt-6 grid gap-7 md:grid-cols-2 md:gap-10">
                          <div>
                            <h4 className="label-mono text-accent">What it covers</h4>
                            <ul className="mt-3 space-y-2.5">
                              {service.covers.map((item) => (
                                <li
                                  key={item}
                                  className="flex gap-3 text-[15px] leading-snug text-ink"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-accent"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="label-mono text-accent">Signs you need it</h4>
                            <ul className="mt-3 space-y-2.5">
                              {service.signs.map((item) => (
                                <li
                                  key={item}
                                  className="flex gap-3 text-[15px] leading-snug text-ink"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-[0.6em] block h-px w-3.5 shrink-0 bg-muted-light"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                          <a
                            href="#quote"
                            onClick={() => onRequestQuote(service.name)}
                            className={cn(
                              buttonVariants({ size: "lg" }),
                              "group h-12 min-h-12 items-center gap-2 rounded-none bg-accent px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-dark hover:text-white focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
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
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-light">
                            This service is preselected on the form
                          </p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </SpotlightCard>
              );
            })}
          </Accordion>
        </div>

        <BlurFade inView delay={0.05} offset={14} className="mt-8">
          <div className="flex flex-col gap-4 border border-ink/15 bg-light px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
            <div className="flex items-start gap-3.5">
              <span className="label-mono mt-0.5 shrink-0 bg-accent px-2 py-1.5 text-white">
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
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
