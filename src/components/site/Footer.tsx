import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { FOOTER_EXPLORE, HOURS, MORE_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  const weekdayDays = HOURS.filter((day) => !day.closed)
    .map((day) => day.short)
    .join(", ");

  return (
    <footer className="relative overflow-hidden bg-black text-[#e8e8e8]">
      <div className="mx-auto max-w-[1200px] px-5 pt-14 md:px-8 md:pt-20">
        <div className="grid gap-10 border-t border-[#c3bcbb]/15 pt-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label="RT Auto Solutions Inc. — home"
              className="inline-flex min-h-11 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
            >
              <Image
                src={asset(SITE.logoOnBlack)}
                alt="RT Auto Solutions Inc."
                width={1401}
                height={1110}
                className="h-16 w-auto md:h-[72px]"
              />
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#c3bcbb]">
              Fast, honest and affordable auto repair in St. John&apos;s, Newfoundland.
              Diagnostics and repairs to routine maintenance for all makes and models.
            </p>
            <Link
              href="/quote"
              className="mt-6 inline-flex min-h-11 items-center gap-2 border border-[#c3bcbb]/50 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
            >
              Request a Quote
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="label-mono text-[#c3bcbb]">Explore</p>
            <ul className="mt-4 space-y-1">
              {FOOTER_EXPLORE.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-mono text-[12px] uppercase tracking-[0.12em] text-[#e8e8e8]/85 transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More info" className="md:col-span-2">
            <p className="label-mono text-[#c3bcbb]">More info</p>
            <ul className="mt-4 space-y-1">
              {MORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-mono text-[12px] uppercase tracking-[0.12em] text-[#e8e8e8]/85 transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label-mono text-[#c3bcbb]">Visit &amp; call</p>
            <address className="mt-4 font-display text-xl font-semibold not-italic leading-snug tracking-[-0.01em] text-white">
              61 Baird Place
              <br />
              St. John&apos;s, NL A1B 2A7
            </address>
            <a
              href={SITE.phoneHref}
              className="mt-3 inline-flex min-h-11 items-center font-display text-xl font-semibold leading-none tracking-[-0.01em] text-[#c3bcbb] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
            >
              {SITE.phoneDisplay}
            </a>
            <p className="mt-1">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-[13px] text-[#e8e8e8]/85 underline decoration-[#c3bcbb]/40 underline-offset-4 transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
              >
                {SITE.email}
              </a>
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-[#c3bcbb]">
              {weekdayDays} · 9:00 AM – 6:00 PM
              <br />
              Sat, Sun · Closed
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#c3bcbb]/15 py-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#c3bcbb] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RT Auto Solutions Inc. All rights reserved.</p>
          <p>61 Baird Place · St. John&apos;s, Newfoundland</p>
        </div>
      </div>
    </footer>
  );
}
