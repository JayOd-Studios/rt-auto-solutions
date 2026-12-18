"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import HoursTable from "@/components/site/HoursTable";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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
          { y: 30, opacity: 0 },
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
          { y: 36, opacity: 0 },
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
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-ink/10 bg-white py-20 text-ink md:scroll-mt-24 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-accent">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-accent" />
                05 — Contact
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(2.4rem,6vw,5.2rem)] uppercase leading-[0.9] tracking-[-0.004em] text-heading"
              >
                Find the shop on
                <br />
                <span className="text-accent">Baird Place.</span>
              </h2>
            </BlurFade>
            <BlurFade inView delay={0.12} offset={14}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-light md:text-lg">
                We are at 61 Baird Place in St. John&apos;s. Call ahead, send an email, or use the
                quote form and we will get back to you during shop hours.
              </p>
            </BlurFade>

            <div className="mt-9 border-t border-ink/15">
              <div
                data-contact-row
                className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <p className="label-mono flex items-center gap-2 pt-2 text-muted-light">
                  <MapPin aria-hidden="true" className="size-3.5 text-accent" />
                  Address
                </p>
                <div>
                  <address className="font-display text-[clamp(1.7rem,3vw,2.5rem)] uppercase not-italic leading-[1.05] tracking-[0.01em] text-ink">
                    61 Baird Place
                    <br />
                    St. John&apos;s, NL A1B 2A7
                  </address>
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "group mt-4 inline-flex h-11 min-h-11 items-center gap-2 rounded-none border border-ink/25 bg-transparent px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                    )}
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
                className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <p className="label-mono flex items-center gap-2 pt-2 text-muted-light">
                  <Phone aria-hidden="true" className="size-3.5 text-accent" />
                  Phone
                </p>
                <div>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex min-h-11 items-center font-display text-[clamp(1.9rem,3.4vw,2.75rem)] uppercase leading-none tracking-[0.01em] text-ink underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:text-accent-dark hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="mt-1 text-[15px] text-muted-light">
                    Tap to call. The fastest way to reach the shop during business hours.
                  </p>
                </div>
              </div>

              <div
                data-contact-row
                className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <p className="label-mono flex items-center gap-2 pt-2 text-muted-light">
                  <Mail aria-hidden="true" className="size-3.5 text-accent" />
                  Email
                </p>
                <div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex min-h-11 flex-wrap items-center break-all font-mono text-base font-medium text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:text-lg"
                  >
                    {SITE.email}
                  </a>
                  <p className="mt-1 text-[15px] text-muted-light">
                    Send a note and we will reply during shop hours.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-12">
            <div data-hours-panel>
              <HoursTable />
              <p className="mt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-muted-light">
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
