"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowDown, Clock, MapPin, Phone } from "lucide-react";
import SplitText from "@/components/SplitText";
import Magnet from "@/components/Magnet";
import { BlurFade } from "@/components/ui/blur-fade";
import OpenStatus from "@/components/site/OpenStatus";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * EFFECTS:
 *  - "Hero Split Reveal": React Bits SplitText lifts the headline in on load.
 *  - "Hero Parallax": GSAP ScrollTrigger scrubs the workshop photo slower than the page.
 *  - "Magnet CTA": React Bits Magnet gives the quote button a small pull toward the cursor.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(bgRef.current, {
          yPercent: 12,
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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-coal text-bone"
    >
      <div ref={bgRef} aria-hidden="true" className="absolute inset-0 -z-20 scale-[1.14] will-change-transform">
        <Image
          src={asset("/images/hero-workshop.webp")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
      </div>
      {/* Layered overlays keep the headline legible over the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,9,0.93)_0%,rgba(10,10,9,0.78)_36%,rgba(10,10,9,0.38)_70%,rgba(10,10,9,0.5)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,9,0.55)_0%,rgba(10,10,9,0)_22%,rgba(10,10,9,0.1)_62%,rgba(10,10,9,0.92)_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-8 pt-28 md:px-10 md:pb-[clamp(1.25rem,3vh,2.5rem)] md:pt-[clamp(6.5rem,15vh,9rem)]">
        <BlurFade inView delay={0.05} offset={10} className="max-w-full">
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2 text-orange-soft">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-orange" />
            St. John&apos;s, Newfoundland
            <span aria-hidden="true" className="text-orange">
              /
            </span>
            All makes &amp; models
          </p>
        </BlurFade>

        <h1
          id="hero-heading"
          aria-label="Fast, honest and affordable auto repair."
          className="mt-[clamp(0.8rem,2.2vh,1.25rem)] max-w-[15ch] font-display text-[clamp(2.9rem,min(9.2vw,13.4vh),8.6rem)] uppercase leading-[0.86] tracking-[-0.005em]"
        >
          <SplitText
            tag="span"
            text="Fast, honest"
            className="block text-bone"
            splitType="chars"
            effect="rise"
            trigger="load"
            delay={24}
            duration={0.95}
            textAlign="left"
            staggerFrom="start"
            mask
          />{" "}
          <SplitText
            tag="span"
            text="and affordable"
            className="block text-orange"
            splitType="chars"
            effect="rise"
            trigger="load"
            delay={18}
            duration={0.95}
            textAlign="left"
            staggerFrom="start"
            mask
          />{" "}
          <SplitText
            tag="span"
            text="auto repair."
            className="block text-bone"
            splitType="chars"
            effect="rise"
            trigger="load"
            delay={20}
            duration={0.95}
            textAlign="left"
            staggerFrom="start"
            mask
          />
        </h1>

        <BlurFade inView delay={0.28} offset={14} className="mt-[clamp(0.95rem,2.6vh,1.75rem)] max-w-[36rem]">
          <p className="text-[1.02rem] leading-relaxed text-[#dcd7cc] md:text-lg">
            Diagnostics and repairs to routine maintenance, with honesty, precision and fast
            turnaround. We treat every vehicle like our own and every customer like family.
          </p>
        </BlurFade>

        <BlurFade inView delay={0.38} offset={14} className="mt-[clamp(1.2rem,3.2vh,2.25rem)] flex flex-wrap items-center gap-3 md:gap-4">
          <Magnet padding={60} magnetStrength={11} maxOffset={6} wrapperClassName="inline-block">
            <a
              href="#quote"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-12 min-h-12 items-center gap-2.5 rounded-none bg-orange px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-bone hover:text-ink focus-visible:ring-2 focus-visible:ring-bone md:px-7",
              )}
            >
              Request a Quote
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </Magnet>
          <a
            href="#services"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group h-12 min-h-12 items-center gap-2.5 rounded-none border border-bone/40 bg-transparent px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink focus-visible:ring-2 focus-visible:ring-orange md:px-7",
            )}
          >
            View Services
            <ArrowDown
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </a>
        </BlurFade>
      </div>

      {/* Hours, address and phone stay visible above the fold on desktop */}
      <div className="relative z-10 border-t border-bone/15 bg-coal/60 backdrop-blur-[3px]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-[1.05fr_1.15fr_1.35fr_1fr]">
          <div className="flex items-start gap-3 border-b border-bone/10 py-4 sm:border-b-0 sm:border-r sm:pr-5 md:py-5 lg:pl-0">
            <OpenStatus />
          </div>

          <div className="flex items-start gap-3 border-b border-bone/10 py-4 sm:border-b-0 sm:pl-5 md:py-5 lg:border-r lg:pr-5">
            <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange" />
            <div>
              <p className="label-mono text-muted-dark">Shop hours</p>
              <p className="mt-1.5 font-mono text-[13px] font-medium tracking-[0.02em] text-bone">
                Mon–Fri · 9:00 AM – 6:00 PM
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-dark">
                Sat–Sun · Closed · NL time
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-b border-bone/10 py-4 sm:pl-5 md:py-5 lg:border-b-0 lg:border-r lg:pr-5">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange" />
            <div>
              <p className="label-mono text-muted-dark">Find the shop</p>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center font-mono text-[13px] font-medium leading-snug tracking-[0.01em] text-bone underline decoration-bone/30 decoration-1 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                61 Baird Place, St. John&apos;s, NL A1B 2A7
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4 sm:pl-5 md:py-5 lg:pr-0">
            <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange" />
            <div>
              <p className="label-mono text-muted-dark">Call the shop</p>
              <a
                href={SITE.phoneHref}
                className="mt-1 inline-flex min-h-11 items-center whitespace-nowrap font-display text-[1.45rem] uppercase leading-none tracking-[0.02em] text-orange transition-colors hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                +1 (709) 351-2408
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
