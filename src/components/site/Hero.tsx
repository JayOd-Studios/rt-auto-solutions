"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import SplitText from "@/components/SplitText";
import OpenStatus from "@/components/site/OpenStatus";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * EFFECTS:
 *  - "Hero Split Reveal": React Bits SplitText lifts the headline in on load.
 *  - "Hero Parallax": GSAP ScrollTrigger moves the owner's photo slower than the page.
 * The photo is the owner's own (hero-engine.jpg) and is never replaced with stock.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(bgRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[88svh] flex-col overflow-hidden bg-[#060606] text-white md:min-h-[92svh]"
    >
      <div ref={bgRef} aria-hidden="true" className="absolute inset-0 -z-20 scale-[1.1] will-change-transform">
        <Image
          src={asset(SITE.heroPhoto)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] md:object-[62%_center]"
        />
      </div>
      {/* Dark overlays keep the headline legible over the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.94)_0%,rgba(0,0,0,0.82)_38%,rgba(0,0,0,0.42)_72%,rgba(0,0,0,0.58)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0)_24%,rgba(0,0,0,0.18)_60%,rgba(6,6,6,0.96)_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 pb-10 pt-28 md:px-8 md:pb-14 md:pt-36">
        <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2 text-[#c3bcbb]">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-[#c3bcbb]" />
          St. John&apos;s, Newfoundland
          <span aria-hidden="true" className="text-[#c3bcbb]/70">
            /
          </span>
          All makes &amp; models
        </p>

        <h1
          id="hero-heading"
          aria-label="Fast, honest and affordable auto repair."
          className="mt-5 max-w-[16ch] font-display text-[clamp(2.3rem,5.4vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.025em]"
        >
          <SplitText
            tag="span"
            text="Fast, honest and"
            className="block text-white"
            splitType="chars"
            effect="rise"
            trigger="load"
            delay={22}
            duration={0.85}
            textAlign="left"
            staggerFrom="start"
            mask
          />{" "}
          <SplitText
            tag="span"
            text="affordable auto repair."
            className="block text-[#c3bcbb]"
            color="#c3bcbb"
            splitType="chars"
            effect="rise"
            trigger="load"
            delay={16}
            duration={0.85}
            textAlign="left"
            staggerFrom="start"
            mask
          />
        </h1>

        <p className="mt-6 max-w-[35rem] text-base leading-relaxed text-[#e8e8e8]/90 md:text-lg">
          Diagnostics and repairs to routine maintenance, for all makes and models. We explain
          what we find, what it needs and what it costs before any work begins.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
          <Link
            href="/quote"
            className="group inline-flex h-12 min-h-12 items-center gap-2.5 border border-[#c3bcbb]/70 bg-black px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb] md:px-7"
          >
            Request a Quote
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/services"
            className="group inline-flex h-12 min-h-12 items-center gap-2.5 border border-[#c3bcbb]/40 bg-black/40 px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb] md:px-7"
          >
            View Services
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* Hours, address and phone stay visible above the fold on desktop */}
      <div className="relative z-10 border-t border-[#c3bcbb]/15 bg-black/70 backdrop-blur-[3px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-[1.05fr_1.15fr_1.35fr_1fr]">
          <div className="flex items-start gap-3 border-b border-[#c3bcbb]/10 py-4 sm:border-b-0 sm:border-r sm:pr-5 md:py-5 lg:pl-0">
            <OpenStatus />
          </div>

          <div className="flex items-start gap-3 border-b border-[#c3bcbb]/10 py-4 sm:border-b-0 sm:pl-5 md:py-5 lg:border-r lg:pr-5">
            <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
            <div>
              <p className="label-mono text-[#c3bcbb]">Shop hours</p>
              <p className="mt-1.5 font-mono text-[13px] font-medium tracking-[0.02em] text-white">
                Mon–Fri · 9:00 AM – 6:00 PM
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#c3bcbb]">
                Sat–Sun · Closed · NL time
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-b border-[#c3bcbb]/10 py-4 sm:pl-5 md:py-5 lg:border-b-0 lg:border-r lg:pr-5">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
            <div>
              <p className="label-mono text-[#c3bcbb]">Find the shop</p>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center font-mono text-[13px] font-medium leading-snug tracking-[0.01em] text-white underline decoration-[#c3bcbb]/40 decoration-1 underline-offset-4 transition-colors hover:text-[#c3bcbb] hover:decoration-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
              >
                61 Baird Place, St. John&apos;s, NL A1B 2A7
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4 sm:pl-5 md:py-5 lg:pr-0">
            <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
            <div>
              <p className="label-mono text-[#c3bcbb]">Call the shop</p>
              <a
                href={SITE.phoneHref}
                className="mt-1 inline-flex min-h-11 items-center whitespace-nowrap font-display text-[1.35rem] font-semibold leading-none tracking-[-0.01em] text-[#c3bcbb] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
