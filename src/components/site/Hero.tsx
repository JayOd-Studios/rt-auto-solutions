"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import SplitText from "@/components/SplitText";
import OpenStatus from "@/components/site/OpenStatus";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_PILLS = ["Diagnostics", "Brakes", "Tires", "Inspections", "A/C", "Maintenance"];

/**
 * EFFECTS:
 *  - "Hero Split Reveal": React Bits SplitText lifts the silver gradient headline in
 *    word by word on load.
 *  - "Hero Parallax": GSAP ScrollTrigger moves the owner's photo slower than the page.
 *  - Slow Ken Burns zoom on the photo (CSS, off with reduced motion).
 * The photo is the owner's own (hero-engine.jpg) and is never replaced with stock.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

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
      className="relative isolate flex min-h-[92svh] flex-col overflow-hidden rounded-b-[2.5rem] bg-[#060606] text-white md:rounded-b-[4rem]"
    >
      <div ref={bgRef} aria-hidden="true" className="absolute inset-0 -z-20 will-change-transform">
        <div className="kenburns absolute inset-0">
          <Image
            src={asset(SITE.heroPhoto)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center] md:object-[62%_center]"
          />
        </div>
      </div>
      {/* Dark overlays keep the headline legible over the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.84)_38%,rgba(0,0,0,0.42)_72%,rgba(0,0,0,0.6)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.66)_0%,rgba(0,0,0,0)_24%,rgba(0,0,0,0.2)_58%,rgba(6,6,6,0.97)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_12%_18%,rgba(195,188,187,0.14),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 pb-8 pt-28 md:px-8 md:pb-10 md:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Image
              src={asset(SITE.logoTransparent)}
              alt=""
              width={1965}
              height={1569}
              priority
              className="logo-glow h-14 w-auto md:h-16"
            />

            <p className="label-mono mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[#c3bcbb]">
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
                className="text-metal block"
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
                className="text-metal block"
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
              <Link href="/quote" className="btn-metal group">
                Request a Quote
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link href="/services" className="btn-metal-ghost group">
                View Services
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Service pill badges animate in after the headline */}
            <motion.ul
              aria-label="Services"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.06, delayChildren: reduceMotion ? 0 : 0.55 } },
              }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {HERO_PILLS.map((item) => (
                <motion.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, y: reduceMotion ? 0 : 8 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  className="pill-outline"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <a
              href="#services"
              className="mt-8 inline-flex min-h-11 items-center gap-2.5 rounded-full font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#c3bcbb] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
            >
              <span className="grid size-9 place-items-center rounded-full border border-[#c3bcbb]/40">
                <motion.span
                  aria-hidden="true"
                  animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ArrowDown className="size-4" />
                </motion.span>
              </span>
              Scroll to services
            </a>
          </div>

          {/* Floating rounded glass cards over the photo (desktop) */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:gap-3">
            <div className="glass-card p-5">
              <OpenStatus />
            </div>
            <div className="glass-card flex items-start gap-3.5 p-5">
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
            <div className="glass-card flex items-start gap-3.5 p-5">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
              <div>
                <p className="label-mono text-[#c3bcbb]">Tap to call</p>
                <a
                  href={SITE.phoneHref}
                  className="mt-1 inline-flex min-h-11 items-center whitespace-nowrap rounded-full font-display text-[1.35rem] font-semibold leading-none tracking-[-0.01em] text-white transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glass info bar on mobile and tablet */}
      <div className="relative z-10 px-5 pb-6 md:px-8 md:pb-8 lg:hidden">
        <div className="glass-card mx-auto grid max-w-[1200px] grid-cols-1 overflow-hidden sm:grid-cols-2">
          <div className="flex items-start gap-3 border-b border-[#c3bcbb]/12 p-4 sm:border-b-0 sm:border-r sm:p-5">
            <OpenStatus />
          </div>
          <div className="flex items-start gap-3 border-b border-[#c3bcbb]/12 p-4 sm:border-b-0 sm:p-5">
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
          <div className="flex items-start gap-3 border-b border-[#c3bcbb]/12 p-4 sm:border-b-0 sm:border-r sm:p-5">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
            <div>
              <p className="label-mono text-[#c3bcbb]">Find the shop</p>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center rounded-full font-mono text-[13px] font-medium leading-snug tracking-[0.01em] text-white underline decoration-[#c3bcbb]/40 decoration-1 underline-offset-4 transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
              >
                61 Baird Place, St. John&apos;s, NL A1B 2A7
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 sm:p-5">
            <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#c3bcbb]" />
            <div>
              <p className="label-mono text-[#c3bcbb]">Tap to call</p>
              <a
                href={SITE.phoneHref}
                className="mt-1 inline-flex min-h-11 items-center whitespace-nowrap rounded-full font-display text-[1.35rem] font-semibold leading-none tracking-[-0.01em] text-[#c3bcbb] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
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
