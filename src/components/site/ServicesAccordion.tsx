"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/animate-ui/components/radix/accordion";
import { asset } from "@/lib/asset";
import { PHOTOS, SERVICE_PHOTO } from "@/lib/photos";
import { SERVICES } from "@/lib/services";

/** Overdamped spring: weighted and solid, no bounce or wobble. */
const ACCORDION_SPRING = { type: "spring" as const, stiffness: 280, damping: 40, mass: 1 };

const spotlightStyle = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "rgba(195, 188, 187, 0.8)",
  "--spotlight-card-shadow": "0 24px 48px -32px rgba(26, 26, 26, 0.35)",
} as CSSProperties;

const quoteHref = (serviceName: string) => `/quote?service=${encodeURIComponent(serviceName)}`;

/**
 * EFFECT: "Service Accordion" — Animate UI accordion (Radix + Motion). The panel opens
 * on a damped height spring and the chevron turns on the same spring. Rows use React
 * Bits SpotlightCard for a soft silver cursor spotlight, with a rounded photo card
 * and a silver gradient label for each service.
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
      className="flex flex-col gap-4"
    >
      {SERVICES.map((service, index) => {
        const isOpen = openId === service.id;
        const number = String(index + 1).padStart(2, "0");
        const photo = PHOTOS[SERVICE_PHOTO[service.id]];

        return (
          <SpotlightCard
            key={service.id}
            theme="light"
            spotlightColor="#c3bcbb"
            intensity={0.5}
            borderGlow={0.9}
            proximity={70}
            smoothing={0.3}
            className="rounded-3xl! p-0!"
            style={spotlightStyle}
          >
            <AccordionItem value={service.id} className="border-b-0">
              <div className="flex items-stretch [&>[data-slot=accordion-header]]:flex-1">
                <AccordionTrigger
                  showArrow={false}
                  className="group/row-trigger min-h-[84px] flex-1 items-center gap-4 rounded-3xl! px-4 py-4 text-left hover:no-underline focus-visible:ring-2 focus-visible:ring-[#6b6b6b] focus-visible:ring-inset md:gap-5 md:px-6 md:py-5"
                >
                  <span className="photo-frame hidden size-16 shrink-0 sm:block md:size-20">
                    <Image
                      src={asset(photo.src)}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </span>
                  <span className="label-mono w-6 shrink-0 text-[#6b6b6b] md:w-8" aria-hidden="true">
                    {number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[clamp(1.3rem,2.8vw,2rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a] transition-colors duration-200 group-hover/row-trigger:text-[#6b6b6b]">
                      {service.name}
                    </span>
                    <span className="mt-2 inline-flex max-w-full rounded-full bg-[linear-gradient(180deg,#f2f2f2_0%,#c3bcbb_55%,#8a8a8a_100%)] px-3 py-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-[#1a1a1a] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] md:text-[10.5px]">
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
                    className="grid size-10 shrink-0 place-items-center rounded-full border"
                  >
                    <ChevronDown className="size-5" strokeWidth={2} />
                  </motion.span>
                </AccordionTrigger>

                <Link
                  href={quoteHref(service.name)}
                  aria-label={`Request a quote for ${service.name}`}
                  className="btn-metal my-auto mr-5 hidden h-11 min-h-11 shrink-0 px-5 lg:inline-flex"
                >
                  Request quote
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <AccordionContent
                className="px-4 pb-0 text-base md:px-6"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={spring}
                style={{ overflow: "hidden" }}
              >
                <div className="border-t border-[#6b6b6b]/20 pb-6 pr-1 pt-6">
                  <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-8">
                    <div className="photo-frame aspect-[4/3] w-full md:aspect-[4/5]">
                      <Image
                        src={asset(photo.src)}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 768px) 220px, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <p className="max-w-2xl text-base leading-relaxed text-[#1a1a1a] md:text-lg">
                        {service.lead}
                      </p>

                      <div className="mt-6 grid gap-7 sm:grid-cols-2 md:gap-8">
                        <div>
                          <h4 className="label-mono text-[#6b6b6b]">What it covers</h4>
                          <ul className="mt-3 space-y-2.5">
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
                          <h4 className="label-mono text-[#6b6b6b]">Signs you need it</h4>
                          <ul className="mt-3 space-y-2.5">
                            {service.signs.map((item) => (
                              <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-[#1a1a1a]">
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.55em] block h-px w-3.5 shrink-0 bg-[#6b6b6b]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <Link href={quoteHref(service.name)} className="btn-metal group h-11 min-h-11 px-5">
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
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                          >
                            Full details
                            <span aria-hidden="true">→</span>
                          </Link>
                        )}
                      </div>
                    </div>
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
