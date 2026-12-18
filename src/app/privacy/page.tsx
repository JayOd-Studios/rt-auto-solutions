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
    body: [
      "This website does not use cookies, analytics or advertising trackers.",
    ],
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
        label="Privacy"
        title="Your information and how we use it."
        intro="Plain privacy information for the quote form and contact details at RT Auto Solutions. If you have a question, ask us and we will be glad to help."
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
                      <p key={paragraph} className="mt-3 break-words text-base leading-relaxed text-[#1a1a1a]">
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
                  href="/terms"
                  className="font-medium underline decoration-[#6b6b6b] decoration-2 underline-offset-4 transition-colors hover:text-[#6b6b6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b6b6b]"
                >
                  Terms page
                </Link>{" "}
                for how we handle quotes and repairs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions about your information?"
        body={`Email ${SITE.email} or call ${SITE.phoneDisplay} during shop hours and we will be glad to help.`}
      />
    </>
  );
}
