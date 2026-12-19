import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "Plain privacy page for RT Auto Solutions in St. John's, NL: what the quote form and contact details are used for, and how to reach us about your information.",
  path: "/privacy",
});

const LAST_UPDATED = "December 19, 2026";

const SECTIONS = [
  {
    title: "What we receive",
    body: [
      "When you use the quote form, you enter your name, email address, vehicle year, make and model, the service you need and a description of the issue.",
      "When you call or email us, we receive the contact details and information you choose to share.",
    ],
  },
  {
    title: "How the quote form works",
    body: [
      `The quote form does not send data to this website. It opens your email app with a draft addressed to ${SITE.email}. We receive your request only when you press send in your email app.`,
    ],
  },
  {
    title: "How we use your details",
    body: [
      "We use your details to reply to your request, give you a quote and arrange any service you ask for.",
      "We do not use your details for advertising.",
    ],
  },
  {
    title: "Cookies and tracking",
    body: ["This website does not use cookies, analytics or advertising trackers."],
  },
  {
    title: "Sharing your information",
    body: [
      "We do not sell your information. We share it only when needed to complete work you have approved, or when the law requires it.",
    ],
  },
  {
    title: "Your choices",
    body: [
      `You can ask what information we hold about you, or ask us to correct or delete it, by emailing ${SITE.email} or calling ${SITE.phoneDisplay}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy"
        intro="Plain privacy information for the quote form and contact details at RT Auto Solutions. If you have a question, ask us and we will be glad to help."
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
                href="/terms"
                className="link-inline font-medium text-[#141414] underline decoration-[#c9cdd2] decoration-2 underline-offset-4 transition-colors hover:decoration-[#141414]"
              >
                Terms page
              </Link>{" "}
              for how we handle quotes and repairs.
            </p>
          </article>
        </div>
      </section>

      <CtaBand
        title="Questions about your information?"
        body={`Email ${SITE.email} or call ${SITE.phoneDisplay} during shop hours and we will be glad to help.`}
      />
    </>
  );
}
