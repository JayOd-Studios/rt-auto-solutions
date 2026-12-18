"use client";

import { useReducedMotion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextReveal } from "@/components/ui/text-reveal";
import { PROMISES, PROMISE_STATEMENT } from "@/lib/content";

/**
 * EFFECT: "Promise Word Reveal" — Magic UI TextReveal fills the promise in word by
 * word as the section scrolls. With reduced motion the promise shows as a plain,
 * fully visible paragraph. BlurFade carries the section entrance.
 */
export default function WhySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="scroll-mt-20 bg-[#060606] py-20 text-white md:scroll-mt-24 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-[#c3bcbb]">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-[#c3bcbb]" />
                02 — Why RT
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="why-heading"
                className="mt-4 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
              >
                Honest work. Fair price.
                <br />
                <span className="text-[#c3bcbb]">Straight answers.</span>
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.12} offset={14} className="lg:col-span-5">
            <p className="max-w-lg text-base leading-relaxed text-[#c3bcbb] md:text-lg">
              Fast, honest and affordable auto repair, and getting you back on the road with
              confidence. That starts with one rule: you hear what we found, what it needs and
              what it costs before any work begins.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* The promise fills in word by word while this band is pinned on screen */}
      <div className="relative mt-6 md:mt-10">
        {reduceMotion ? (
          <div className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-14">
            <p className="max-w-4xl font-display text-[clamp(1.6rem,3.8vw,3rem)] font-bold leading-[1.18] tracking-[-0.02em] text-white">
              {PROMISE_STATEMENT}
            </p>
          </div>
        ) : (
          <TextReveal className="promise-reveal h-[145vh] md:h-[165vh]">
            {PROMISE_STATEMENT}
          </TextReveal>
        )}
      </div>

      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <ol className="grid gap-x-10 gap-y-8 border-t border-[#c3bcbb]/15 pt-8 md:grid-cols-2 md:pt-10" aria-label="What we promise">
          {PROMISES.map((promise, index) => (
            <li key={promise.title} className="border-t border-[#c3bcbb]/15 pt-6">
              <div className="flex items-start gap-5">
                <span className="label-mono mt-1.5 shrink-0 text-[#c3bcbb]" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.3rem,2.2vw,1.7rem)] font-bold leading-[1.15] tracking-[-0.015em] text-white">
                    {promise.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-[#c3bcbb] md:text-base">
                    {promise.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#c3bcbb]">
          No invented numbers. No fine print. Just the work your vehicle needs, explained before
          we start.
        </p>
      </div>
    </section>
  );
}
