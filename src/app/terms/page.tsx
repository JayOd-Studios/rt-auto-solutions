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

export const LAST_UPDATED = "December 19, 2026";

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
    body: [`Call ${SITE.phoneDisplay} or email ${SITE.email} and we will be glad to help.`],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms"
        intro="Plain terms for how we handle quotes and repair work at RT Auto Solutions. If anything is unclear, ask us before work begins."
      />

      <section className="bg-[#f7f7f5] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <article className="max-w-[65ch]">
            <p className="text-[15px] text-[#55585c]">Last updated: {LAST_UPDATED}</p>

            {SECTIONS.map((section) => (
              <section key={section.title} className="mt-8 border-t border-[#c9cdd2] pt-6">
                <h2 className="display-mid text-[24px] text-[#141414]">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 break-words text-[17px] leading-[1.7] text-[#2b2e31]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <p className="mt-8 border-t border-[#c9cdd2] pt-6 text-[16px] leading-relaxed text-[#2b2e31]">
              See also our{" "}
              <Link
                href="/privacy"
                className="link-inline font-medium text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
              >
                Privacy page
              </Link>{" "}
              for how we handle the details you send us.
            </p>
          </article>
        </div>
      </section>

      <CtaBand
        title="Ready to tell us what is going on?"
        body="Send the quote form with a few details and we will get back to you during shop hours with next steps."
      />
    </>
  );
}
