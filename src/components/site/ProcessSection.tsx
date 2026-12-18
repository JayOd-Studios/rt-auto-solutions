"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { AnimatedList } from "@/components/ui/animated-list";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    n: "01",
    title: "Book or drop in",
    body: "Call, email or send the quote form. Tell us what you are noticing and we will find a time that works, or stop by during shop hours.",
  },
  {
    n: "02",
    title: "Diagnosis explained first",
    body: "We inspect and diagnose the issue, then explain what we found, what it needs and what it will cost, in plain language.",
  },
  {
    n: "03",
    title: "You approve the repairs",
    body: "Nothing gets repaired until you approve the work and the price. No surprises at pickup.",
  },
  {
    n: "04",
    title: "Pickup",
    body: "Pick up your vehicle and get back on the road with confidence. We will explain what was done and answer your questions.",
  },
];

function StepCard({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <article className="relative w-full border border-bone/12 bg-coal-2 p-6 pl-7 md:p-7 md:pl-9">
      <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-orange" />
      <div className="flex items-center gap-3">
        <span className="label-mono text-orange">Step {step.n}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-bone/12" />
        <span
          aria-hidden="true"
          className="font-display text-4xl leading-none text-bone/12 md:text-5xl"
        >
          {step.n}
        </span>
      </div>
      <h3 className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] uppercase leading-[0.95] tracking-[0.01em] text-bone">
        {step.title}
      </h3>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#cbc6bb] md:text-base">
        {step.body}
      </p>
    </article>
  );
}

/**
 * EFFECTS:
 *  - "Step Stack": Magic UI AnimatedList springs the four steps in one after another.
 *    (Chosen over StickyScrollReveal: the process is short and sequential, and
 *    StickyScrollReveal is built for long sections driven by a scroll-linked image swap.
 *    AnimatedList keeps the four steps on one screen in order.)
 *  - "Process Photo Wipe": GSAP ScrollTrigger clip-path reveal on the workshop photo.
 */
export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-process-photo]",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-process-photo]", start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          "[data-process-rail]",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: { trigger: "[data-process-list]", start: "top 78%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#0c0c0b] py-20 text-bone md:scroll-mt-24 md:py-28"
    >
      <div aria-hidden="true" className="grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,90,26,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-orange">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-orange" />
                03 — The Process
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="process-heading"
                className="mt-4 font-display text-[clamp(2.5rem,6vw,5.2rem)] uppercase leading-[0.9] tracking-[-0.004em]"
              >
                From first call
                <br />
                to <span className="text-orange">pickup.</span>
              </h2>
            </BlurFade>
            <BlurFade inView delay={0.12} offset={14}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#cbc6bb] md:text-lg">
                Four simple steps. You know what is happening with your vehicle at each one, and
                nothing moves forward without your say-so.
              </p>
            </BlurFade>

            <div
              data-process-photo
              className="relative mt-8 hidden aspect-[4/5] w-full max-w-[380px] overflow-hidden border border-bone/15 lg:block"
            >
              <Image
                src={asset("/images/lift-work.webp")}
                alt="A mechanic at work beside a vehicle raised on a lift in the workshop"
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,0)_50%,rgba(12,12,11,0.9)_100%)]"
              />
              <p className="absolute inset-x-0 bottom-0 p-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-bone">
                Book ahead, or drop in during shop hours
              </p>
            </div>

            <BlurFade inView delay={0.1} offset={12}>
              <a
                href="#quote"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group mt-8 hidden h-12 min-h-12 items-center gap-2 rounded-none border border-bone/30 bg-transparent px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-orange hover:bg-orange hover:text-ink focus-visible:ring-2 focus-visible:ring-orange lg:inline-flex",
                )}
              >
                Start with the quote form
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </BlurFade>
          </div>

          <div className="relative lg:col-span-7">
            <span
              aria-hidden="true"
              data-process-rail
              className="absolute -left-5 top-0 hidden h-full w-px origin-top bg-orange/50 lg:block"
            />

            <div data-process-list>
              {reduceMotion ? (
                <ol className="flex flex-col gap-4" aria-label="How it works">
                  {STEPS.map((step) => (
                    <li key={step.n}>
                      <StepCard step={step} />
                    </li>
                  ))}
                </ol>
              ) : (
                <AnimatedList
                  className="w-full items-stretch gap-4"
                  delay={620}
                  role="list"
                  aria-label="How it works"
                >
                  {/* Reversed input so the final top-to-bottom order reads 01, 02, 03, 04 */}
                  {[...STEPS].reverse().map((step) => (
                    <div key={step.n} role="listitem" className="w-full">
                      <StepCard step={step} />
                    </div>
                  ))}
                </AnimatedList>
              )}
            </div>

            <BlurFade inView delay={0.1} offset={12} className="mt-6 lg:hidden">
              <a
                href="#quote"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group h-12 min-h-12 w-full items-center justify-center gap-2 rounded-none bg-orange px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-bone focus-visible:ring-2 focus-visible:ring-bone sm:w-auto",
                )}
              >
                Start with the quote form
                <span aria-hidden="true">→</span>
              </a>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
