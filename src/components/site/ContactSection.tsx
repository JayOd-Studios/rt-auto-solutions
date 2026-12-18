"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import HoursTable from "@/components/site/HoursTable";
import { asset } from "@/lib/asset";
import { PHOTOS } from "@/lib/photos";
import { SITE } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * EFFECT: "Contact Ledger" — GSAP ScrollTrigger slides the shop photo, contact
 * cards and hours panel in with a soft stagger. Motion is off for reduced motion,
 * so every card sits in its final place.
 */
export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photo = PHOTOS["shop-interior"];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-contact-row]");
        gsap.fromTo(
          rows,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.09,
            scrollTrigger: { trigger: rows[0]?.parentElement, start: "top 82%", once: true },
          },
        );
        gsap.fromTo(
          "[data-hours-panel]",
          { y: 26, opacity: 0 },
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
      className="section-light scroll-mt-20 py-14 text-[#1a1a1a] md:scroll-mt-24 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div data-contact-row className="photo-frame aspect-[16/10] w-full">
              <Image
                src={asset(photo.src)}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0)_55%,rgba(6,6,6,0.85)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="pill-metal">Find the shop</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-white">
                  61 Baird Place, St. John&apos;s
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#6b6b6b] md:text-lg">
              We are at 61 Baird Place in St. John&apos;s. Call ahead, send an email, or use the
              quote form and we will get back to you during shop hours.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div data-contact-row className="card-metal p-5">
                <p className="label-mono flex items-center gap-2 text-[#6b6b6b]">
                  <MapPin aria-hidden="true" className="size-3.5 text-[#1a1a1a]" />
                  Address
                </p>
                <address className="mt-3 font-display text-[1.45rem] font-bold not-italic leading-[1.2] tracking-[-0.02em] text-[#1a1a1a]">
                  61 Baird Place
                  <br />
                  St. John&apos;s, NL A1B 2A7
                </address>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-metal group mt-4 h-11 min-h-11 px-5"
                >
                  Open in Google Maps
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              <div data-contact-row className="card-metal flex flex-col p-5">
                <p className="label-mono flex items-center gap-2 text-[#6b6b6b]">
                  <Phone aria-hidden="true" className="size-3.5 text-[#1a1a1a]" />
                  Phone
                </p>
                <a
                  href={SITE.phoneHref}
                  className="mt-3 inline-flex min-h-11 items-center rounded-full font-display text-[1.45rem] font-bold leading-none tracking-[-0.02em] text-[#1a1a1a] underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:text-[#6b6b6b] hover:decoration-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                >
                  {SITE.phoneDisplay}
                </a>
                <p className="mt-1 text-[15px] leading-relaxed text-[#6b6b6b]">
                  Tap to call. The fastest way to reach the shop during business hours.
                </p>
              </div>

              <div data-contact-row className="card-metal p-5 sm:col-span-2">
                <p className="label-mono flex items-center gap-2 text-[#6b6b6b]">
                  <Mail aria-hidden="true" className="size-3.5 text-[#1a1a1a]" />
                  Email
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-3 inline-flex min-h-11 flex-wrap items-center break-all rounded-full font-mono text-base font-medium text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b] md:text-lg"
                >
                  {SITE.email}
                </a>
                <p className="mt-1 text-[15px] text-[#6b6b6b]">
                  Send a note and we will reply during shop hours.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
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
