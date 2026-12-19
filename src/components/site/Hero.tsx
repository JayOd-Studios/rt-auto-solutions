import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import OpenStatus from "@/components/site/OpenStatus";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

/**
 * Home hero. Paper background, left-aligned expanded headline, the owner's own
 * engine photo as a square image on the right, and one solid graphite panel for
 * open now, hours and address. No gradient, no glass, no Ken Burns, no pills.
 */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="bg-[#f7f7f5]">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 lg:pt-3">
            <h1
              id="hero-heading"
              className="display max-w-[14ch] text-[clamp(2.75rem,5.6vw,4.7rem)] text-[#141414]"
            >
              Auto repair in St.&nbsp;John&apos;s.
            </h1>
            <p className="mt-6 max-w-[44ch] text-[19px] leading-relaxed text-[#2b2e31] md:text-[21px]">
              Diagnostics, repairs and routine maintenance for all makes and models. You get the
              price before work starts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={SITE.phoneHref} className="btn btn-orange min-h-[52px] px-6 text-[17px]">
                <Phone aria-hidden="true" className="size-[18px] shrink-0" />
                Call {SITE.phoneDisplay}
              </a>
              <Link href="/quote" className="btn btn-ink min-h-[52px] px-6 text-[17px]">
                Get a quote
              </Link>
            </div>
            <p className="mt-5 text-[15px] text-[#55585c]">
              Walk-ins are welcome during shop hours.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="photo aspect-[4/3] w-full lg:aspect-square">
              <Image
                src={asset(SITE.heroPhoto)}
                alt="A technician working under the hood of a car in the shop"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[62%_center]"
              />
            </div>
            <p className="mt-2 text-[14px] text-[#55585c]">Under the hood.</p>
          </div>
        </div>

        {/* One solid graphite panel: open now, hours and address. Never glass. */}
        <div className="on-dark mt-10 grid gap-6 rounded-[10px] bg-[#1b1d1f] p-6 text-white sm:grid-cols-3 md:mt-12 md:gap-8 md:p-8">
          <OpenStatus />
          <div>
            <h2 className="text-[15px] font-semibold text-[#c9cdd2]">Shop hours</h2>
            <p className="mt-2 text-[17px] font-medium text-white">Mon–Fri · 9:00 AM – 6:00 PM</p>
            <p className="mt-0.5 text-[15px] text-[#c9cdd2]">
              Sat–Sun · Closed · Newfoundland time
            </p>
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-[#c9cdd2]">Address</h2>
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center text-[17px] font-medium leading-snug text-white underline decoration-[#c9cdd2]/60 underline-offset-4 transition-colors hover:decoration-white"
            >
              61 Baird Place, St. John&apos;s, NL A1B 2A7
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
