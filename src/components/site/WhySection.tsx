"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextReveal } from "@/components/ui/text-reveal";
import { asset } from "@/lib/asset";
import { PHOTOS } from "@/lib/photos";
import { PROMISES, PROMISE_STATEMENT } from "@/lib/content";

/**
 * EFFECT: "Promise Word Reveal" — Magic UI TextReveal fills the promise in word by
 * word as the section scrolls. With reduced motion the promise shows as a plain,
 * fully visible paragraph. BlurFade carries the section entrance.
 */
export default function WhySection() {
  const reduceMotion = useReducedMotion();
  const photo = PHOTOS["hands-engine"];

  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="section-dark relative mx-3 scroll-mt-20 overflow-hidden rounded-[2rem] py-16 text-white md:mx-6 md:scroll-mt-24 md:rounded-[2.5rem] md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(195,188,187,0.12),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <BlurFade inView>
              <p className="pill-metal">02 — Why RT</p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={8}>
              <h2
                id="why-heading"
                className="mt-5 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
              >
                Honest work. Fair price.
                <br />
                <span className="text-metal">Straight answers.</span>
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.1} offset={8} className="lg:col-span-5">
            <p className="max-w-lg text-base leading-relaxed text-[#c3bcbb] md:text-lg">
              Fast, honest and affordable auto repair, and getting you back on the road with
              confidence. That starts with one rule: you hear what we found, what it needs and
              what it costs before any work begins.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* The promise fills in word by word while this band is pinned on screen */}
      <div className="relative mt-4 md:mt-8">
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

      <div className="relative mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="photo-frame aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                src={asset(photo.src)}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0)_50%,rgba(6,6,6,0.9)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="pill-metal">Under the hood</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-white">
                  Every make and model, explained before we start.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="grid gap-4 sm:grid-cols-2" aria-label="What we promise">
              {PROMISES.map((promise, index) => (
                <li key={promise.title} className="card-dark flex flex-col p-5 md:p-6">
                  <span className="label-mono text-[#c3bcbb]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[clamp(1.25rem,2vw,1.55rem)] font-bold leading-[1.15] tracking-[-0.015em] text-white">
                    {promise.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#c3bcbb]">{promise.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
