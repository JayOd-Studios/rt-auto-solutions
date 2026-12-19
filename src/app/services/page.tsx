import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { ServiceLedgerByNeed } from "@/components/site/ServiceLedger";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Auto repair services at RT Auto Solutions in St. John's, NL: vehicle diagnostics, auto repair, preventative maintenance, brakes, tires, inspections, air conditioning and basic electrical diagnostics. All makes and models.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Diagnostics, repairs and routine maintenance for all makes and models. Each row shows what is included, how the price is set and when the time is confirmed."
      />

      <section className="bg-[#f7f7f5] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <ServiceLedgerByNeed />

          <div className="mt-10 flex flex-col gap-3 border-t border-[#c9cdd2] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[62ch] text-[16px] leading-relaxed text-[#55585c]">
              Want the detail on one service: symptoms, what we check, the fix and common
              questions?
            </p>
            <Link href="/service-details" className="btn btn-ink shrink-0">
              Service details
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
