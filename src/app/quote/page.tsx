import { Suspense } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import QuoteForm from "@/components/site/QuoteForm";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Quote",
  description:
    "Get a quote from RT Auto Solutions in St. John's, NL. Tell us about your vehicle, the service you need and when you need it. The form opens an email draft addressed to inquiry@rt-autosolutions.ca.",
  path: "/quote",
});

function FormFallback() {
  return (
    <div className="card p-6 text-[#55585c]">
      <p className="text-[15px]">Loading the quote form…</p>
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Get a quote"
        intro="Tell us what the car is doing. The form opens your email app with a draft to inquiry@rt-autosolutions.ca, and we reply during shop hours. If it is urgent, call the shop."
      />

      <section className="bg-[#f7f7f5] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="display-mid text-[28px] text-[#141414]">Prefer to talk?</h2>
              <p className="mt-2 max-w-[40ch] text-[16px] leading-relaxed text-[#55585c]">
                Call the shop during hours and we will help right away. You can also email the
                details instead of using the form.
              </p>

              <dl className="mt-6 border-t border-[#c9cdd2]">
                <div className="border-b border-[#c9cdd2] py-4">
                  <dt className="text-[14px] font-semibold text-[#55585c]">Call the shop</dt>
                  <dd className="mt-1">
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex min-h-11 items-center gap-2 text-[22px] font-bold text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#141414]"
                    >
                      <Phone aria-hidden="true" className="size-5 shrink-0" />
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="border-b border-[#c9cdd2] py-4">
                  <dt className="text-[14px] font-semibold text-[#55585c]">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="inline-flex min-h-11 items-center break-all text-[16px] font-medium text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
                    >
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div className="border-b border-[#c9cdd2] py-4">
                  <dt className="text-[14px] font-semibold text-[#55585c]">Shop hours</dt>
                  <dd className="mt-1 text-[16px] leading-relaxed text-[#141414]">
                    Mon–Fri · 9:00 AM – 6:00 PM
                    <br />
                    Sat–Sun · Closed · Newfoundland time
                  </dd>
                </div>
                <div className="border-b border-[#c9cdd2] py-4">
                  <dt className="text-[14px] font-semibold text-[#55585c]">Address</dt>
                  <dd className="mt-1">
                    <a
                      href={SITE.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-[16px] leading-relaxed text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
                    >
                      61 Baird Place, St. John&apos;s, NL A1B 2A7
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-[14px] leading-relaxed text-[#55585c]">
                By sending a quote request you agree to our{" "}
                <Link href="/terms" className="link-inline font-medium text-[#141414] underline underline-offset-4">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="link-inline font-medium text-[#141414] underline underline-offset-4">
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
