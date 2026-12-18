import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import ServicesAccordion from "@/components/site/ServicesAccordion";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Auto repair services at RT Auto Solutions in St. John's, NL: vehicle diagnostics, auto repair, preventative maintenance, brakes, tires, inspections and air conditioning. All makes and models.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Everything your car needs, in one place."
        intro="Diagnostics and repairs to routine maintenance, for all makes and models. Open a service to see what it covers and the signs that mean you need it. Every service links to the quote form with that service preselected."
      />

      <section className="bg-white py-16 text-[#1a1a1a] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <ServicesAccordion showDetailsLink />

          <div className="mt-8 flex flex-col gap-4 border border-[#6b6b6b]/30 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
            <div className="flex items-start gap-3.5">
              <span className="label-mono mt-0.5 shrink-0 bg-[#1a1a1a] px-2 py-1.5 text-white">
                Note
              </span>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#1a1a1a]">
                <strong className="font-semibold">Electrical work is limited.</strong> We do basic
                electrical diagnostics only. Tell us what is happening and we will say plainly
                whether it is something we can take on.
              </p>
            </div>
            <Link
              href="/quote?service=Vehicle%20Diagnostics"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-[6px] transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
            >
              Ask about your issue
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="mt-8 text-[15px] leading-relaxed text-[#6b6b6b]">
            Want more detail on a single service?{" "}
            <Link
              href="/service-details"
              className="font-medium text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-2 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
            >
              See Service Details
            </Link>{" "}
            for each service on its own page section.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
