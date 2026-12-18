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
 * EFFECT: "Ticker Velocity" — React Bits ScrollVelocity. The silver strip drifts on its
 * own and gently speeds up, reverses and skews with page scroll velocity. It stops in
 * its start position with reduced motion.
 */
export default function TickerStrip() {
  const row = (
    <span key="ticker-row" className="inline-flex items-center">
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="mx-5 inline-block size-2 rotate-45 bg-[#1a1a1a]/35 md:mx-8 md:size-2.5"
          />
        </span>
      ))}
    </span>
  );

  return (
    <section
      aria-label="Services at RT Auto Solutions: Diagnostics, Brakes, Tires, Inspections, A/C and Maintenance"
      className="relative overflow-hidden bg-[#c3bcbb] py-3.5 text-[#1a1a1a] md:py-4"
    >
      <ScrollVelocity
        texts={[row]}
        velocity={1.6}
        numCopies={4}
        damping={60}
        stiffness={300}
        pauseOnHover
        skewWithVelocity={1.2}
        fontSize="clamp(1.35rem, 3.2vw, 2.5rem)"
        fontWeight={600}
        color="#1a1a1a"
        className="font-display font-semibold tracking-[-0.01em]"
      />
    </section>
  );
}
