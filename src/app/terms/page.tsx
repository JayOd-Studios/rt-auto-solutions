import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms",
  description:
    "Plain terms for quotes and repairs at RT Auto Solutions in St. John's, NL: quotes are estimates until inspection, no work starts without your approval, and electrical work is limited to basic diagnostics.",
  path: "/terms",
});

const SECTIONS = [
  {
    title: "Quotes are estimates",
    body: [
      "A quote is our best estimate based on the information you give us. The final price is confirmed after we inspect the vehicle.",
      "A quote request sent through this website is not a booking until we confirm it with you.",
    ],
  },
  {
    title: "No work without your approval",
    body: [
      "We do not start repairs until you approve the work and the price.",
      "If we find something else that needs attention, we will explain it and ask for your approval before we continue.",
    ],
  },
  {
    title: "Electrical work is limited",
    body: [
      "Electrical work is limited to basic electrical diagnostics. We will tell you plainly if a job is outside what we can take on.",
    ],
  },
  {
    title: "Parts and timing",
    body: [
      "Parts availability and repair time can vary. We will tell you what to expect and let you know if anything changes.",
    ],
  },
  {
    title: "Payment and warranty",
    body: [
      "Please ask the shop about payment methods, warranty terms and any other questions before work begins.",
    ],
  },
  {
    title: "Questions about these terms",
    body: [
      `Call ${SITE.phoneDisplay} or email ${SITE.email} and we will be glad to help.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        label="Terms"
        title="Terms for quotes and repairs."
        intro="Plain terms for how we handle quotes and repair work at RT Auto Solutions. If anything is unclear, ask us before work begins."
      />

      <section className="bg-white py-16 text-[#1a1a1a] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="max-w-3xl">
            {SECTIONS.map((section, index) => (
              <section
                key={section.title}
                className="border-t border-[#6b6b6b]/25 py-8 first:border-t-0 first:pt-0"
              >
                <div className="flex items-start gap-5">
                  <span className="label-mono mt-1.5 shrink-0 text-[#6b6b6b]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-[clamp(1.35rem,2.2vw,1.7rem)] font-bold leading-[1.15] tracking-[-0.015em] text-[#1a1a1a]">
                      {section.title}
                    </h2>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-base leading-relaxed text-[#1a1a1a]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            ))}

            <div className="mt-6 border border-[#6b6b6b]/30 bg-white px-5 py-5 md:px-7">
              <p className="text-[15px] leading-relaxed text-[#1a1a1a]">
                See also our{" "}
                <Link
                  href="/privacy"
                  className="font-medium underline decoration-[#6b6b6b] decoration-2 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  Privacy page
                </Link>{" "}
                for how we handle the details you send us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to tell us what is going on?"
        body="Send the quote form with a few details and we will get back to you during shop hours with next steps."
      />
    </>
  );
}
