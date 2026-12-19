import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Full-width graphite closing band with straight edges. Flat fills only:
 * orange Call, white outline Get a quote.
 */
export default function CtaBand({
  title = "Tell us what is going on with your car.",
  body = "Share a few details and we will get back to you during shop hours with next steps. If it is urgent, call the shop and we will help right away.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="on-dark bg-[#1b1d1f] text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 md:grid-cols-12 md:items-end md:gap-10 md:px-8 md:py-16">
        <div className="md:col-span-7">
          <h2 className="display max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] text-white">
            {title}
          </h2>
          <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-[#c9cdd2] md:text-[18px]">
            {body}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 md:col-span-5 md:items-end">
          <div className="flex flex-wrap gap-3">
            <a href={SITE.phoneHref} className="btn btn-orange">
              <Phone aria-hidden="true" className="size-4 shrink-0" />
              Call {SITE.phoneDisplay}
            </a>
            <Link href="/quote" className="btn btn-line-light">
              Get a quote
            </Link>
          </div>
          <p className="text-[14px] text-[#c9cdd2] md:text-right">
            Mon–Fri 9:00 AM – 6:00 PM · 61 Baird Place, St. John&apos;s
          </p>
        </div>
      </div>
    </section>
  );
}
