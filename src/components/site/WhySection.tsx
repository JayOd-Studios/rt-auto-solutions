"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextReveal } from "@/components/ui/text-reveal";
import { asset } from "@/lib/asset";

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

const PROMISE_STATEMENT =
  "A clear price before work starts. Every repair explained in plain language. Whatever you drive, we tell you straight what it needs. Every vehicle treated like our own, and every customer like family.";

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
      className="scroll-mt-20 bg-dark py-20 text-white md:scroll-mt-24 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-accent-on-dark">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-accent-on-dark" />
                02 — Why RT
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="why-heading"
                className="mt-4 font-display text-[clamp(2.5rem,6vw,5.2rem)] uppercase leading-[0.9] tracking-[-0.004em] text-white"
              >
                Honest work.
                <br />
                Fair price.
                <br />
                Straight answers.
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.12} offset={14} className="lg:col-span-5">
            <p className="max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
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
          <div className="mx-auto max-w-5xl px-5 py-10 md:px-10 md:py-16">
            <p className="max-w-5xl font-display text-[clamp(1.85rem,5.2vw,4.3rem)] uppercase leading-[0.98] tracking-[0.01em] text-white">
              {PROMISE_STATEMENT}
            </p>
          </div>
        ) : (
          <TextReveal className="promise-reveal h-[145vh] md:h-[165vh]">
            {PROMISE_STATEMENT}
          </TextReveal>
        )}
      </div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="relative aspect-[5/4] w-full overflow-hidden border border-white/15 sm:aspect-[16/10] lg:aspect-[5/4]">
              <Image
                src={asset("/images/engine-bay.webp")}
                alt="A close view of an engine bay with a mechanic's hands working under the hood"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0)_45%,rgba(6,6,6,0.9)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white">
                  Under the hood, every make and model
                </p>
                <span aria-hidden="true" className="mb-1 block h-2 w-2 shrink-0 bg-accent-on-dark" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-white/15" aria-label="What we promise">
              {PROMISES.map((promise, index) => (
                <li key={promise.title} className="relative border-b border-white/15 py-6 pl-5 md:py-8 md:pl-8">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[3px] bg-accent"
                  />
                  <div className="flex items-start gap-5 md:gap-7">
                    <span className="label-mono mt-2 shrink-0 text-accent-on-dark" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.7rem,3.4vw,2.7rem)] uppercase leading-[0.95] tracking-[0.01em] text-white">
                        {promise.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75 md:text-base">
                        {promise.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted-dark">
              No invented numbers. No fine print. Just the work your vehicle needs, explained
              before we start.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
