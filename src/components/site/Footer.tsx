import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { FOOTER_EXPLORE, MORE_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="on-dark mt-16 border-t border-[#c9cdd2]/25 bg-[#1b1d1f] text-[#f7f7f5] md:mt-24">
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-12 md:px-8 md:pt-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label="RT Auto Solutions Inc. — home"
              className="inline-flex min-h-11 items-center"
            >
              <Image
                src={asset(SITE.logoOnBlack)}
                alt="RT Auto Solutions Inc."
                width={1401}
                height={1110}
                className="h-16 w-auto mix-blend-screen md:h-[72px]"
              />
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-[#c9cdd2]">
              Auto repair shop at 61 Baird Place, St. John&apos;s, Newfoundland. Diagnostics,
              repairs and routine maintenance for all makes and models.
            </p>
            <Link href="/quote" className="btn btn-orange btn-sm mt-5">
              Get a quote
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#c9cdd2]">
              Explore
            </h2>
            <ul className="mt-3 space-y-0.5">
              {FOOTER_EXPLORE.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-[15px] text-[#f7f7f5]/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More info" className="md:col-span-2">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#c9cdd2]">
              More info
            </h2>
            <ul className="mt-3 space-y-0.5">
              {MORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-[15px] text-[#f7f7f5]/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#c9cdd2]">
              Visit and call
            </h2>
            <address className="mt-3 text-[18px] font-semibold not-italic leading-snug text-white">
              61 Baird Place
              <br />
              St. John&apos;s, NL A1B 2A7
            </address>
            <p className="mt-2">
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-11 items-center text-[18px] font-semibold text-[#e85d04] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {SITE.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-11 items-center break-all text-[15px] text-[#f7f7f5]/90 underline decoration-[#c9cdd2]/60 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {SITE.email}
              </a>
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#c9cdd2]">
              Mon–Fri · 9:00 AM – 6:00 PM
              <br />
              Sat–Sun · Closed · Newfoundland time
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1 border-t border-[#c9cdd2]/25 pt-5 text-[13px] text-[#c9cdd2] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RT Auto Solutions Inc. All rights reserved.</p>
          <p>61 Baird Place · St. John&apos;s, Newfoundland</p>
        </div>
      </div>
    </footer>
  );
}
