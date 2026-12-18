"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import HoursTable from "@/components/site/HoursTable";
import { SITE } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * EFFECT: "Contact Ledger" — GSAP ScrollTrigger slides the address, phone and email
 * rows in with a soft stagger, and the hours panel follows. Motion is off for
 * reduced motion, so every row sits in its final place.
 */
export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-contact-row]");
        gsap.fromTo(
          rows,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: rows[0]?.parentElement, start: "top 82%", once: true },
          },
        );
        gsap.fromTo(
          "[data-hours-panel]",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-hours-panel]", start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact details and shop hours"
      className="scroll-mt-20 bg-white py-16 text-[#1a1a1a] md:scroll-mt-24 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="max-w-lg text-base leading-relaxed text-[#6b6b6b] md:text-lg">
              We are at 61 Baird Place in St. John&apos;s. Call ahead, send an email, or use the
              quote form and we will get back to you during shop hours.
            </p>

            <div className="mt-8 border-t border-[#6b6b6b]/30">
              <div
                data-contact-row
                className="grid gap-3 border-b border-[#6b6b6b]/25 py-6 sm:grid-cols-[130px_1fr] sm:gap-6"
              >
                <p className="label-mono flex items-center gap-2 pt-2 text-[#6b6b6b]">
                  <MapPin aria-hidden="true" className="size-3.5 text-[#1a1a1a]" />
                  Address
                </p>
                <div>
                  <address className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold not-italic leading-[1.15] tracking-[-0.02em] text-[#1a1a1a]">
                    61 Baird Place
                    <br />
                    St. John&apos;s, NL A1B 2A7
                  </address>
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex h-11 min-h-11 items-center gap-2 border border-[#1a1a1a]/30 bg-white px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                  >
                    Open in Google Maps
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>

              <div
                data-contact-row
                className="grid gap-3 border-b border-[#6b6b6b]/25 py-6 sm:grid-cols-[130px_1fr] sm:gap-6"
              >
                <p className="label-mono flex items-center gap-2 pt-2 text-[#6b6b6b]">
                  <Phone aria-hidden="true" className="size-3.5 text-[#1a1a1a]" />
                  Phone
                </p>
                <div>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex min-h-11 items-center font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold leading-none tracking-[-0.02em] text-[#1a1a1a] underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:text-[#6b6b6b] hover:decoration-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="mt-1 text-[15px] text-[#6b6b6b]">
                    Tap to call. The fastest way to reach the shop during business hours.
                  </p>
                </div>
              </div>

              <div
                data-contact-row
                className="grid gap-3 border-b border-[#6b6b6b]/25 py-6 sm:grid-cols-[130px_1fr] sm:gap-6"
              >
                <p className="label-mono flex items-center gap-2 pt-2 text-[#6b6b6b]">
                  <Mail aria-hidden="true" className="size-3.5 text-[#1a1a1a]" />
                  Email
                </p>
                <div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex min-h-11 flex-wrap items-center break-all font-mono text-base font-medium text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b] md:text-lg"
                  >
                    {SITE.email}
                  </a>
                  <p className="mt-1 text-[15px] text-[#6b6b6b]">
                    Send a note and we will reply during shop hours.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-2">
            <div data-hours-panel>
              <HoursTable />
              <p className="mt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-[#6b6b6b]">
                All makes and models. Fast, honest and affordable auto repair in St. John&apos;s,
                Newfoundland.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
