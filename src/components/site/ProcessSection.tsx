"use client";

import { useRef, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { CalendarCheck, Search, Check, Car, type LucideIcon } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { BlurFade } from "@/components/ui/blur-fade";
import Stepper, { Step } from "@/components/Stepper";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS: { n: string; title: string; body: string; icon: LucideIcon }[] = [
  {
    n: "01",
    title: "Book",
    body: "Call, email or send the quote form. Tell us what the vehicle is doing and pick a time that works, or drop in during shop hours.",
    icon: CalendarCheck,
  },
  {
    n: "02",
    title: "Diagnose",
    body: "We inspect and test the vehicle, then explain what we found, what it needs and what it will cost, in plain language.",
    icon: Search,
  },
  {
    n: "03",
    title: "Approve",
    body: "Nothing is repaired until you approve the work and the price. No surprises at pickup.",
    icon: Check,
  },
  {
    n: "04",
    title: "Pickup",
    body: "Pick up your vehicle and get back on the road with confidence. We explain what was done and answer your questions.",
    icon: Car,
  },
];

/** Blue beam colours for the dark band. */
const BEAM_START = "#64b5f6";
const BEAM_STOP = "#1565c0";
const BEAM_BASE = "#ffffff";

const stepperVars = {
  "--stepper-ink": "#ffffff",
  "--stepper-muted": "#b8b8b8",
  "--stepper-faint": "rgba(255, 255, 255, 0.3)",
  "--stepper-ring": "#64b5f6",
  "--stepper-well": "#060606",
  "--stepper-track": "rgba(255, 255, 255, 0.14)",
  "--stepper-hover-fill": "rgba(255, 255, 255, 0.06)",
  "--stepper-tile": "#252525",
  "--stepper-tile-edge": "rgba(255, 255, 255, 0.16)",
  "--stepper-tile-highlight": "rgba(255, 255, 255, 0.06)",
  "--stepper-tile-shadow": "none",
  "--stepper-solid": "#1565c0",
  "--stepper-solid-ink": "#ffffff",
  "--stepper-solid-hover": "brightness(1.15)",
} as CSSProperties;

/**
 * Desktop: a blue line travels through the four steps (Book → Diagnose → Approve → Pickup).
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
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.n} className="flex min-w-0 flex-col items-center text-center">
              <p className="label-mono text-accent-on-dark">Step {step.n}</p>
              <div
                ref={nodeRefs[index]}
                className="relative z-10 mt-4 grid size-[72px] shrink-0 place-items-center border border-white/15 bg-surface-dark text-accent-on-dark md:size-20"
              >
                <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2.3rem)] uppercase leading-none tracking-[0.01em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/75 md:text-[15px]">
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
          pathOpacity={0.16}
          gradientStartColor={BEAM_START}
          gradientStopColor={BEAM_STOP}
          duration={reduceMotion ? 0.001 : 2.4}
          delay={reduceMotion ? 0 : index * 2}
          repeat={reduceMotion ? 0 : Infinity}
          repeatDelay={reduceMotion ? 0 : 3.6}
        />
      ))}
    </div>
  );
}

/**
 * EFFECT: "Animated Beam Flow" — Magic UI AnimatedBeam sends a blue line through the
 * four steps on desktop. Mobile uses the React Bits Stepper to step through the same
 * four stages. Magic UI DotPattern is a fixed, very subtle texture behind the band
 * (no glow, no movement). BlurFade carries the section entrance.
 */
export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-dark py-20 text-white md:scroll-mt-24 md:py-28"
    >
      <DotPattern
        aria-hidden="true"
        width={26}
        height={26}
        cx={1}
        cy={1}
        cr={1}
        className="text-white/[0.09] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,#000_10%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-accent-on-dark">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-accent-on-dark" />
                03 — The Process
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={16}>
              <h2
                id="process-heading"
                className="mt-4 font-display text-[clamp(2.5rem,6vw,5.2rem)] uppercase leading-[0.9] tracking-[-0.004em] text-white"
              >
                From first call
                <br />
                to pickup.
              </h2>
            </BlurFade>
          </div>
          <div className="lg:col-span-5">
            <BlurFade inView delay={0.12} offset={14}>
              <p className="max-w-md text-base leading-relaxed text-white/80 md:text-lg">
                Four simple steps. You know what is happening with your vehicle at each one, and
                nothing moves forward without your say-so.
              </p>
            </BlurFade>
            <BlurFade inView delay={0.16} offset={14}>
              <a
                href="#quote"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group mt-6 hidden h-12 min-h-12 items-center gap-2 rounded-none bg-accent px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-dark hover:text-white focus-visible:ring-2 focus-visible:ring-accent-on-dark lg:inline-flex",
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
        </div>

        {/* Desktop: beam through the four steps */}
        <div className="mt-14 hidden lg:block xl:mt-20">
          <ProcessBeam />
        </div>

        {/* Mobile and tablet: React Bits Stepper */}
        <div className="mt-10 lg:hidden">
          <div className="border border-white/12 bg-surface-dark p-3 sm:p-5">
            <Stepper
              theme="dark"
              accentColor="#1565c0"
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
                  <p className="label-mono text-accent-on-dark">Ready when you are</p>
                  <h3 className="mt-2 font-display text-[clamp(1.9rem,7.4vw,2.6rem)] uppercase leading-[0.95] text-white">
                    Start with a quote.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                    Send the quote form, call the shop, or drop in during shop hours.
                  </p>
                  <a
                    href="#quote"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "mt-5 inline-flex h-12 min-h-12 items-center gap-2 rounded-none bg-accent px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-dark hover:text-white focus-visible:ring-2 focus-visible:ring-accent-on-dark",
                    )}
                  >
                    Request a Quote
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              }
            >
              {STEPS.map((step) => (
                <Step key={step.n} title={step.title}>
                  <div className="pb-2">
                    <p className="label-mono text-accent-on-dark">Step {step.n}</p>
                    <h3 className="mt-2 font-display text-[clamp(1.9rem,7.4vw,2.6rem)] uppercase leading-[0.95] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/80">{step.body}</p>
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
