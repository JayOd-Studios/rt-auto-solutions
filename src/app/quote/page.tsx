import { Suspense } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import QuoteForm from "@/components/site/QuoteForm";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Request a quote from RT Auto Solutions in St. John's, NL. Tell us about your vehicle and the service you need. The form opens an email draft addressed to inquiry@rt-autosolutions.ca.",
  path: "/quote",
});

function FormFallback() {
  return (
    <div className="border border-[#c3bcbb]/20 bg-[#060606] p-6 text-[#c3bcbb]">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em]">Loading the quote form…</p>
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <PageHeader
        label="Quote Form"
        title="Tell us what is going on with your car."
        intro="Share a few details and we will get back to you during shop hours with next steps. If it is urgent, call the shop and we will help right away."
      />

      <section className="bg-white py-16 text-[#1a1a1a] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1a1a1a]">
                Prefer to talk? Call the shop.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#6b6b6b]">
                The quote form is the quickest way to send us the details. If you would rather
                talk it through, call or email and we will help.
              </p>

              <ul className="mt-7 border-t border-[#6b6b6b]/30">
                <li className="border-b border-[#6b6b6b]/25 py-4">
                  <a
                    href={SITE.phoneHref}
                    className="group flex min-h-11 items-start gap-3.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                  >
                    <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#6b6b6b]" />
                    <span>
                      <span className="label-mono block text-[#6b6b6b]">Call the shop</span>
                      <span className="mt-1 block font-display text-xl font-semibold leading-none tracking-[-0.01em] text-[#1a1a1a] transition-colors group-hover:text-[#6b6b6b]">
                        {SITE.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="border-b border-[#6b6b6b]/25 py-4">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="group flex min-h-11 items-start gap-3.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                  >
                    <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#6b6b6b]" />
                    <span className="min-w-0">
                      <span className="label-mono block text-[#6b6b6b]">Email</span>
                      <span className="mt-1 block break-all font-mono text-[14px] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors group-hover:text-[#6b6b6b]">
                        {SITE.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="border-b border-[#6b6b6b]/25 py-4">
                  <div className="flex items-start gap-3.5">
                    <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#6b6b6b]" />
                    <div>
                      <p className="label-mono text-[#6b6b6b]">Shop hours</p>
                      <p className="mt-1 font-mono text-[13px] leading-relaxed tracking-[0.02em] text-[#1a1a1a]">
                        Mon–Fri · 9:00 AM – 6:00 PM
                        <br />
                        Sat–Sun · Closed · NL time
                      </p>
                    </div>
                  </div>
                </li>
                <li className="border-b border-[#6b6b6b]/25 py-4">
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-start gap-3.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6b6b]"
                  >
                    <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#6b6b6b]" />
                    <span>
                      <span className="label-mono block text-[#6b6b6b]">Find the shop</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors group-hover:text-[#6b6b6b]">
                        {SITE.address.full}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>

              <p className="mt-5 text-sm leading-relaxed text-[#6b6b6b]">
                By sending a quote request you agree to our{" "}
                <Link
                  href="/terms"
                  className="font-medium text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  Privacy
                </Link>{" "}
                pages.
              </p>
            </div>

            <div className="lg:col-span-8">
              <Suspense fallback={<FormFallback />}>
                <QuoteForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
