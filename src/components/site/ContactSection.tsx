import { ArrowUpRight } from "lucide-react";
import HoursTable from "@/components/site/HoursTable";
import { SITE } from "@/lib/site";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "RT Auto Solutions, 61 Baird Place, St. John's, NL A1B 2A7",
)}&output=embed`;

/**
 * Contact details, hours and map on paper. Used on the Contact page and on About.
 */
export default function ContactSection({
  heading = "Contact and hours",
}: {
  heading?: string;
}) {
  return (
    <section
      id="contact"
      aria-label="Contact details, hours and map"
      className="scroll-mt-24 bg-[#f7f7f5] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <h2 className="display text-[clamp(2rem,3.8vw,2.9rem)] text-[#141414]">{heading}</h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <dl className="border-t border-[#c9cdd2]">
              <div className="grid gap-1 border-b border-[#c9cdd2] py-5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#55585c]">
                  Address
                </dt>
                <dd>
                  <address className="text-[20px] font-semibold not-italic leading-snug text-[#141414]">
                    61 Baird Place
                    <br />
                    St. John&apos;s, NL A1B 2A7
                  </address>
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-ink mt-1 text-[15px]"
                  >
                    Open in Google Maps
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </dd>
              </div>

              <div className="grid gap-1 border-b border-[#c9cdd2] py-5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#55585c]">
                  Phone
                </dt>
                <dd>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex min-h-11 items-center text-[24px] font-bold text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#141414]"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#55585c]">
                    Tap to call. The fastest way to reach the shop during business hours.
                  </p>
                </dd>
              </div>

              <div className="grid gap-1 border-b border-[#c9cdd2] py-5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#55585c]">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex min-h-11 flex-wrap items-center break-all text-[18px] font-medium text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
                  >
                    {SITE.email}
                  </a>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#55585c]">
                    Send a note and we will reply during shop hours.
                  </p>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <HoursTable />
          </div>
        </div>

        <div className="mt-10">
          <div className="border border-[#c9cdd2] bg-white">
            <iframe
              title="Map to RT Auto Solutions at 61 Baird Place, St. John's, NL A1B 2A7"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[16/10] w-full sm:aspect-[21/9]"
            />
          </div>
          <p className="mt-2 text-[14px] text-[#55585c]">
            Map data from Google Maps.{" "}
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-ink link-inline text-[14px] text-[#141414]"
            >
              Open directions
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
