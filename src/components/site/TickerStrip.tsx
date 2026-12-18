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
 * EFFECT: "Ticker Velocity" — React Bits ScrollVelocity. A calm marquee of silver
 * gradient pill badges drifts on its own and eases with page scroll. It stops in
 * its start position with reduced motion.
 */
export default function TickerStrip() {
  const row = (
    <span key="ticker-row" className="inline-flex items-center">
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="pill-metal mx-1.5 px-5 py-2.5 text-[11px] md:mx-2.5 md:px-6 md:py-3 md:text-xs">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="mx-1 inline-block size-1.5 rotate-45 rounded-[2px] bg-[#6b6b6b]/50 md:mx-2 md:size-2"
          />
        </span>
      ))}
    </span>
  );

  return (
    <section
      aria-label="Services at RT Auto Solutions: Diagnostics, Brakes, Tires, Inspections, A/C and Maintenance"
      className="relative overflow-hidden py-6 md:py-8"
    >
      <ScrollVelocity
        texts={[row]}
        velocity={1.2}
        numCopies={4}
        damping={60}
        stiffness={300}
        pauseOnHover
        fadeEdges
        skewWithVelocity={0.5}
        fontSize="12px"
        color="#1a1a1a"
        className="font-mono font-semibold uppercase tracking-[0.14em]"
      />
    </section>
  );
}
