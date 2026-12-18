"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PROMISES = [
  {
    title: "Fair and upfront pricing",
    body: "You get a clear price before work starts. No vague estimates and no surprise charges when you pick up the keys.",
  },
  {
    title: "Explained clearly",
    body: "We explain every service in plain language: what we found, what it needs and why. You always know what you are paying for.",
  },
  {
    title: "All makes and models",
    body: "Cars, SUVs and trucks of every make. Whatever you drive, we will tell you straight what it needs.",
  },
  {
    title: "Treated like family",
    body: "Every vehicle is treated like our own, and every customer like family. That is the standard from the first call to pickup.",
  },
];

/**
 * EFFECTS:
 *  - "Promise Ledger": GSAP ScrollTrigger slides each promise in and draws its orange
 *    rule from the top; the photo wipes open with a clip-path.
 *  - "Promise Band Parallax": full-bleed shop photo drifts behind the promise statement.
 */
export default function WhySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-promise-row]");
        gsap.fromTo(
          rows,
          { x: 44, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: rows[0]?.parentElement, start: "top 80%", once: true },
          },
        );
        gsap.fromTo(
          "[data-promise-rule]",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: { trigger: rows[0]?.parentElement, start: "top 80%", once: true },
          },
        );
        gsap.fromTo(
          "[data-why-image-wrap]",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-why-image-wrap]", start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          "[data-band-bg]",
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div ref={sectionRef}>
      <section
        id="why-us"
        aria-labelledby="why-heading"
        className="scroll-mt-20 bg-coal py-20 text-bone md:scroll-mt-24 md:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <BlurFade inView>
                <p className="label-mono flex items-center gap-3 text-orange">
                  <span aria-hidden="true" className="inline-block h-px w-7 bg-orange" />
                  02 — Why RT
                </p>
              </BlurFade>
              <BlurFade inView delay={0.06} offset={16}>
                <h2
                  id="why-heading"
                  className="mt-4 font-display text-[clamp(2.5rem,6vw,5.2rem)] uppercase leading-[0.9] tracking-[-0.004em]"
                >
                  Honest work.
                  <br />
                  Fair price.
                  <br />
                  <span className="text-orange">Straight answers.</span>
                </h2>
              </BlurFade>

              <BlurFade inView delay={0.12} offset={14}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-[#d4cfc4] md:text-lg">
                  Fast, honest and affordable auto repair, and getting you back on the road with
                  confidence. We treat every vehicle like our own and every customer like family.
                </p>
              </BlurFade>
              <BlurFade inView delay={0.18} offset={14}>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#d4cfc4] md:text-lg">
                  That starts with one rule: you hear what we found, what it needs and what it
                  costs before any work begins.
                </p>
              </BlurFade>

              <div
                data-why-image-wrap
                className="relative mt-9 aspect-[5/4] w-full overflow-hidden border border-bone/15 sm:aspect-[16/10] lg:aspect-[5/4]"
              >
                <Image
                  src={asset("/images/engine-bay.webp")}
                  alt="A close view of an engine bay with a mechanic's hands working under an orange hood"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,0)_45%,rgba(12,12,11,0.88)_100%)]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-bone">
                    Under the hood, every make and model
                  </p>
                  <span aria-hidden="true" className="mb-1 block h-2 w-2 shrink-0 bg-orange" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-20">
              <ol className="overflow-hidden border-t border-bone/15" aria-label="What we promise">
                {PROMISES.map((promise, index) => (
                  <li
                    key={promise.title}
                    data-promise-row
                    className="relative border-b border-bone/15 py-7 pl-5 md:py-9 md:pl-8"
                  >
                    <span
                      aria-hidden="true"
                      data-promise-rule
                      className="absolute left-0 top-0 h-full w-[3px] origin-top bg-orange"
                    />
                    <div className="flex items-start gap-5 md:gap-7">
                      <span className="label-mono mt-2 shrink-0 text-orange" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[clamp(1.7rem,3.4vw,2.7rem)] uppercase leading-[0.95] tracking-[0.01em] text-bone">
                          {promise.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#cbc6bb] md:text-base">
                          {promise.body}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <BlurFade inView delay={0.1} offset={12} className="mt-8">
                <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted-dark">
                  No invented numbers. No fine print. Just the work your vehicle needs, explained
                  before we start.
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed promise band with GSAP parallax */}
      <section
        ref={bandRef}
        aria-labelledby="promise-band-heading"
        className="relative isolate overflow-hidden bg-coal py-24 text-bone md:py-36"
      >
        <div
          data-band-bg
          aria-hidden="true"
          className="absolute inset-x-0 -top-[12%] -z-20 h-[124%]"
        >
          <Image
            src={asset("/images/shop-floor.webp")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-55"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,12,11,0.94)_0%,rgba(12,12,11,0.72)_50%,rgba(12,12,11,0.45)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-px bg-bone/15"
        />

        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <BlurFade inView>
            <p className="label-mono flex items-center gap-3 text-orange">
              <span aria-hidden="true" className="inline-block h-px w-7 bg-orange" />
              The RT promise
            </p>
          </BlurFade>
          <BlurFade inView delay={0.08} offset={20}>
            <h2
              id="promise-band-heading"
              className="mt-5 max-w-5xl font-display text-[clamp(2.3rem,6.6vw,5.8rem)] uppercase leading-[0.9] tracking-[-0.004em]"
            >
              A clear explanation.
              <br />
              A fair price.
              <br />
              <span className="text-orange">Your car back on the road.</span>
            </h2>
          </BlurFade>
          <BlurFade inView delay={0.16} offset={14}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#d4cfc4] md:text-lg">
              That is what fast, honest and affordable means at RT Auto Solutions.
            </p>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
