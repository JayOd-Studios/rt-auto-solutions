import { NAV_LINKS, SITE, HOURS } from "@/lib/site";

export default function Footer() {
  const weekdayDays = HOURS.filter((day) => !day.closed)
    .map((day) => day.short)
    .join(", ");

  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      <div className="mx-auto max-w-[1400px] px-5 pt-14 md:px-10 md:pt-20">
        <div className="grid gap-10 border-t border-white/12 pt-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
            >
              <span
                aria-hidden="true"
                className="relative grid size-10 place-items-center bg-accent font-display text-xl leading-none text-white"
              >
                RT
                <span className="absolute -right-1 -top-1 size-2 bg-dark" />
              </span>
              <span className="font-display text-2xl uppercase leading-none tracking-[0.02em] text-white">
                RT Auto <span className="text-accent-on-dark">Solutions</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
              Fast, honest and affordable auto repair in St. John&apos;s, Newfoundland.
              Diagnostics and repairs to routine maintenance for all makes and models.
            </p>
            <a
              href="#quote"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-on-dark underline decoration-accent-on-dark decoration-2 underline-offset-[6px] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
            >
              Request a Quote
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label-mono text-muted-dark">Explore</p>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-mono text-[12px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quote"
                  className="inline-flex min-h-11 items-center font-mono text-[12px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
                >
                  Request a Quote
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label-mono text-muted-dark">Visit &amp; call</p>
            <address className="mt-4 font-display text-2xl uppercase not-italic leading-[1.05] tracking-[0.01em] text-white">
              61 Baird Place
              <br />
              St. John&apos;s, NL A1B 2A7
            </address>
            <a
              href={SITE.phoneHref}
              className="mt-3 inline-flex min-h-11 items-center font-display text-2xl uppercase leading-none tracking-[0.02em] text-accent-on-dark transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
            >
              {SITE.phoneDisplay}
            </a>
            <p className="mt-1">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-[13px] text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
              >
                {SITE.email}
              </a>
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted-dark">
              {weekdayDays} · 9:00 AM – 6:00 PM
              <br />
              Sat, Sun · Closed
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/12 py-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RT Auto Solutions. All rights reserved.</p>
          <p>61 Baird Place · St. John&apos;s, Newfoundland</p>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap font-display text-[clamp(4rem,16.5vw,15rem)] uppercase leading-[0.78] tracking-[0.01em] text-white/[0.06]"
        >
          RT Auto Solutions
        </p>
      </div>
    </footer>
  );
}
