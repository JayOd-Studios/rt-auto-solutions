"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/animate-ui/components/radix/accordion";
import { SERVICES } from "@/lib/services";

/** Overdamped spring: weighted and solid, no bounce or wobble. */
const ACCORDION_SPRING = { type: "spring" as const, stiffness: 280, damping: 40, mass: 1 };

const spotlightStyle = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "rgba(107, 107, 107, 0.3)",
  "--spotlight-card-shadow": "none",
} as CSSProperties;

const quoteHref = (serviceName: string) => `/quote?service=${encodeURIComponent(serviceName)}`;

/**
 * EFFECT: "Service Accordion" — Animate UI accordion (Radix + Motion). The panel opens
 * on a damped height spring and the chevron turns on the same spring. Rows use React
 * Bits SpotlightCard for a soft silver cursor spotlight.
 */
export default function ServicesAccordion({ showDetailsLink = false }: { showDetailsLink?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const spring = reduceMotion ? { duration: 0 } : ACCORDION_SPRING;

  return (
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
            spotlightColor="#c3bcbb"
            intensity={0.55}
            borderGlow={0.9}
            proximity={70}
            smoothing={0.3}
            className="rounded-none! p-0!"
            style={spotlightStyle}
          >
            <AccordionItem value={service.id} className="border-b-0">
              <div className="flex items-stretch [&>[data-slot=accordion-header]]:flex-1">
                <AccordionTrigger
                  showArrow={false}
                  className="group/row-trigger min-h-[76px] flex-1 items-center gap-4 rounded-none! px-5 py-5 text-left hover:no-underline focus-visible:ring-2 focus-visible:ring-[#6b6b6b] focus-visible:ring-inset md:gap-6 md:px-8 md:py-6"
                >
                  <span className="label-mono w-6 shrink-0 text-[#6b6b6b] md:w-9" aria-hidden="true">
                    {number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[clamp(1.3rem,2.8vw,2rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a] transition-colors duration-200 group-hover/row-trigger:text-[#6b6b6b]">
                      {service.name}
                    </span>
                    <span className="mt-1.5 block font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-[#6b6b6b] md:text-[11px]">
                      {service.tag}
                    </span>
                  </span>
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      backgroundColor: isOpen ? "#1a1a1a" : "#ffffff",
                      color: isOpen ? "#ffffff" : "#1a1a1a",
                      borderColor: isOpen ? "#1a1a1a" : "rgba(107, 107, 107, 0.45)",
                    }}
                    transition={spring}
                    className="grid size-10 shrink-0 place-items-center border"
                  >
                    <ChevronDown className="size-5" strokeWidth={2} />
                  </motion.span>
                </AccordionTrigger>

                <Link
                  href={quoteHref(service.name)}
                  aria-label={`Request a quote for ${service.name}`}
                  className="my-auto mr-6 hidden h-11 min-h-11 shrink-0 items-center gap-1.5 border border-[#1a1a1a] bg-[#1a1a1a] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b] lg:inline-flex"
                >
                  Request quote
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <AccordionContent
                className="px-5 pb-0 text-base md:px-8"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={spring}
                style={{ overflow: "hidden" }}
              >
                <div className="border-t border-[#6b6b6b]/20 pb-7 pr-1 pt-6 md:pl-[3.75rem]">
                  <p className="max-w-2xl text-base leading-relaxed text-[#1a1a1a] md:text-lg">
                    {service.lead}
                  </p>

                  <div className="mt-6 grid gap-7 md:grid-cols-2 md:gap-10">
                    <div>
                      <h4 className="label-mono text-[#6b6b6b]">What it covers</h4>
                      <ul className="mt-3 space-y-2.5">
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
                      <h4 className="label-mono text-[#6b6b6b]">Signs you need it</h4>
                      <ul className="mt-3 space-y-2.5">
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

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href={quoteHref(service.name)}
                      className="group inline-flex h-12 min-h-12 items-center gap-2 border border-[#1a1a1a] bg-[#1a1a1a] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                    >
                      Request a quote for {service.name}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                    {showDetailsLink && (
                      <Link
                        href={`/service-details#${service.id}`}
                        className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                      >
                        Full details
                        <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </SpotlightCard>
        );
      })}
    </Accordion>
  );
}
