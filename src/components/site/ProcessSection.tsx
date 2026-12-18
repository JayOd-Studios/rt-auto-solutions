"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { CalendarCheck, Search, Check, Car, type LucideIcon } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { BlurFade } from "@/components/ui/blur-fade";
import Stepper, { Step } from "@/components/Stepper";
import { PROCESS_STEPS } from "@/lib/content";

const STEP_ICONS: LucideIcon[] = [CalendarCheck, Search, Check, Car];

/** Silver beam colours for the dark band. */
const BEAM_START = "#e8e8e8";
const BEAM_STOP = "#c3bcbb";
const BEAM_BASE = "#c3bcbb";

const stepperVars = {
  "--stepper-ink": "#ffffff",
  "--stepper-muted": "#c3bcbb",
  "--stepper-faint": "rgba(195, 188, 187, 0.35)",
  "--stepper-ring": "#c3bcbb",
  "--stepper-well": "#060606",
  "--stepper-track": "rgba(195, 188, 187, 0.2)",
  "--stepper-hover-fill": "rgba(195, 188, 187, 0.08)",
  "--stepper-tile": "#000000",
  "--stepper-tile-edge": "rgba(195, 188, 187, 0.3)",
  "--stepper-tile-highlight": "rgba(255, 255, 255, 0.06)",
  "--stepper-tile-shadow": "none",
  "--stepper-solid": "#c3bcbb",
  "--stepper-solid-ink": "#1a1a1a",
  "--stepper-solid-hover": "brightness(1.08)",
} as CSSProperties;

/**
 * Desktop: a silver line travels through the four steps (Book → Diagnose → Approve → Pickup).
 * AnimatedBeam is Magic UI's component; with reduced motion the beams stay as the static
 * connection line.
 */
function ProcessBeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];
  const reduceMotion = useReducedMotion();

  return (
    <div ref={containerRef} className="relative">
      <div className="grid grid-cols-4 gap-4 md:gap-8">
        {PROCESS_STEPS.map((step, index) => {
          const Icon = STEP_ICONS[index];
          return (
            <div key={step.n} className="flex min-w-0 flex-col items-center text-center">
              <p className="label-mono text-[#c3bcbb]">Step {step.n}</p>
              <div
                ref={nodeRefs[index]}
                className="relative z-10 mt-4 grid size-[72px] shrink-0 place-items-center border border-[#c3bcbb]/25 bg-black text-[#c3bcbb] md:size-20"
              >
                <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-none tracking-[-0.015em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-[#c3bcbb] md:text-[15px]">
                {step.body}
              </p>
            </div>
          );
        })}
      </div>

      {/* Three beams run in sequence so one line travels through all four steps */}
      {[0, 1, 2].map((index) => (
        <AnimatedBeam
          key={index}
          containerRef={containerRef}
          fromRef={nodeRefs[index]}
          toRef={nodeRefs[index + 1]}
          pathColor={BEAM_BASE}
          pathWidth={2}
          pathOpacity={0.2}
          gradientStartColor={BEAM_START}
          gradientStopColor={BEAM_STOP}
          duration={reduceMotion ? 0.001 : 3.2}
          delay={reduceMotion ? 0 : index * 2.4}
          repeat={reduceMotion ? 0 : Infinity}
          repeatDelay={reduceMotion ? 0 : 4.2}
        />
      ))}
    </div>
  );
}

/**
 * EFFECT: "Animated Beam Flow" — Magic UI AnimatedBeam sends a silver line through the
 * four steps on desktop. Mobile uses the React Bits Stepper to step through the same
 * four stages. Magic UI DotPattern is a fixed, very subtle texture behind the band
 * (no glow, no movement). BlurFade carries the section entrance.
 */
export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#c3bcbb]/10 bg-[#060606] py-20 text-white md:scroll-mt-24 md:py-28"
    >
      <DotPattern
        aria-hidden="true"
        width={26}
        height={26}
        cx={1}
        cy={1}
        cr={1}
        className="text-[#c3bcbb]/10 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,#000_10%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-[#c3bcbb]">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-[#c3bcbb]" />
                03 — The Process
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="process-heading"
                className="mt-4 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
              >
                From first call
                <br />
                <span className="text-[#c3bcbb]">to pickup.</span>
              </h2>
            </BlurFade>
          </div>
          <div className="lg:col-span-5">
            <BlurFade inView delay={0.12} offset={14}>
              <p className="max-w-md text-base leading-relaxed text-[#c3bcbb] md:text-lg">
                Four simple steps. You know what is happening with your vehicle at each one, and
                nothing moves forward without your say-so.
              </p>
            </BlurFade>
            <BlurFade inView delay={0.16} offset={14}>
              <Link
                href="/quote"
                className="group mt-6 hidden h-12 min-h-12 items-center gap-2 border border-[#c3bcbb]/70 bg-black px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb] lg:inline-flex"
              >
                Start with the quote form
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </BlurFade>
          </div>
        </div>

        {/* Desktop: beam through the four steps */}
        <div className="mt-14 hidden lg:block xl:mt-20">
          <ProcessBeam />
        </div>

        {/* Mobile and tablet: React Bits Stepper */}
        <div className="mt-10 lg:hidden">
          <div className="border border-[#c3bcbb]/20 bg-black p-3 sm:p-5">
            <Stepper
              theme="dark"
              accentColor="#c3bcbb"
              frame={false}
              radius={0}
              width="100%"
              transition="slide"
              indicator="numbers"
              showFooter
              backButtonText="Back"
              nextButtonText="Next step"
              completeButtonText="Done"
              className="stepper-rt"
              style={stepperVars}
              completedContent={
                <div className="pb-2">
                  <p className="label-mono text-[#c3bcbb]">Ready when you are</p>
                  <h3 className="mt-2 font-display text-[clamp(1.7rem,6.4vw,2.3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
                    Start with a quote.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#c3bcbb]">
                    Send the quote form, call the shop, or drop in during shop hours.
                  </p>
                  <Link
                    href="/quote"
                    className="mt-5 inline-flex h-12 min-h-12 items-center gap-2 border border-[#c3bcbb]/70 bg-black px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
                  >
                    Request a Quote
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              }
            >
              {PROCESS_STEPS.map((step) => (
                <Step key={step.n} title={step.title}>
                  <div className="pb-2">
                    <p className="label-mono text-[#c3bcbb]">Step {step.n}</p>
                    <h3 className="mt-2 font-display text-[clamp(1.7rem,6.4vw,2.3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#c3bcbb]">{step.body}</p>
                  </div>
                </Step>
              ))}
            </Stepper>
          </div>
        </div>
      </div>
    </section>
  );
}
