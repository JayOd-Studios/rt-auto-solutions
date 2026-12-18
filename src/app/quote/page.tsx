import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import QuoteForm from "@/components/site/QuoteForm";
import { asset } from "@/lib/asset";
import { PHOTOS } from "@/lib/photos";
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
    <div className="card-dark p-6 text-[#c3bcbb]">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em]">Loading the quote form…</p>
    </div>
  );
}

export default function QuotePage() {
  const photo = PHOTOS["engine-hands-close"];

  return (
    <>
      <PageHeader
        label="Quote Form"
        title="Tell us what is going on with your car."
        intro="Share a few details and we will get back to you during shop hours with next steps. If it is urgent, call the shop and we will help right away."
      />

      <section className="section-light py-14 text-[#1a1a1a] md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="photo-frame aspect-[4/3] w-full">
                <Image
                  src={asset(photo.src)}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0)_55%,rgba(6,6,6,0.85)_100%)]"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="pill-metal">What we promise</p>
                </div>
              </div>

              <h2 className="mt-7 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1a1a1a]">
                Prefer to talk? Call the shop.
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#6b6b6b]">
                The quote form is the quickest way to send us the details. If you would rather
                talk it through, call or email and we will help.
              </p>

              <div className="mt-6 grid gap-3">
                <a
                  href={SITE.phoneHref}
                  className="card-metal group flex min-h-11 items-start gap-3.5 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white">
                    <Phone aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="label-mono block text-[#6b6b6b]">Call the shop</span>
                    <span className="mt-1 block font-display text-xl font-semibold leading-none tracking-[-0.01em] text-[#1a1a1a] transition-colors group-hover:text-[#6b6b6b]">
                      {SITE.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="card-metal group flex min-h-11 items-start gap-3.5 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white">
                    <Mail aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-mono block text-[#6b6b6b]">Email</span>
                    <span className="mt-1 block break-all font-mono text-[14px] text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors group-hover:text-[#6b6b6b]">
                      {SITE.email}
                    </span>
                  </span>
                </a>
                <div className="card-metal flex items-start gap-3.5 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white">
                    <Clock aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="label-mono text-[#6b6b6b]">Shop hours</p>
                    <p className="mt-1 font-mono text-[13px] leading-relaxed tracking-[0.02em] text-[#1a1a1a]">
                      Mon–Fri · 9:00 AM – 6:00 PM
                      <br />
                      Sat–Sun · Closed · NL time
                    </p>
                  </div>
                </div>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-metal group flex min-h-11 items-start gap-3.5 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a1a1a] text-white">
                    <MapPin aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="label-mono block text-[#6b6b6b]">Find the shop</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-[#1a1a1a] underline decoration-[#6b6b6b] decoration-1 underline-offset-4 transition-colors group-hover:text-[#6b6b6b]">
                      {SITE.address.full}
                    </span>
                  </span>
                </a>
              </div>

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
