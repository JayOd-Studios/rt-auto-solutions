import ScrollVelocity from "@/components/ScrollVelocity";

const TICKER_ITEMS = [
  "Diagnostics",
  "Brakes",
  "Tires",
  "Inspections",
  "A/C",
  "Maintenance",
];

/**
 * EFFECT: "Ticker Velocity" — React Bits ScrollVelocity. The strip drifts on its own
 * and speeds up, reverses and skews with page scroll velocity. Static with reduced motion.
 */
export default function TickerStrip() {
  const row = (
    <span key="ticker-row" className="inline-flex items-center">
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="mx-5 inline-block size-2.5 rotate-45 bg-ink md:mx-8 md:size-3.5"
          />
        </span>
      ))}
    </span>
  );

  return (
    <section
      aria-label="Services at RT Auto Solutions: Diagnostics, Brakes, Tires, Inspections, A/C and Maintenance"
      className="relative overflow-hidden border-y-2 border-ink/20 bg-orange py-4 text-ink md:py-5"
    >
      <ScrollVelocity
        texts={[row]}
        velocity={2.4}
        numCopies={4}
        damping={60}
        stiffness={320}
        pauseOnHover
        skewWithVelocity={2}
        fontSize="clamp(1.7rem, 4.6vw, 3.6rem)"
        fontWeight={400}
        className="font-display uppercase leading-none tracking-[0.015em]"
      />
    </section>
  );
}
