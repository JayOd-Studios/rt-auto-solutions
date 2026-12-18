import PageHeader from "@/components/site/PageHeader";
import ContactSection from "@/components/site/ContactSection";
import CtaBand from "@/components/site/CtaBand";
import { localBusinessData, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact RT Auto Solutions at 61 Baird Place, St. John's, NL A1B 2A7. Call +1 (709) 351-2408 or email inquiry@rt-autosolutions.ca. Open Monday to Friday, 9 AM to 6 PM.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Only real facts: name, address, phone, email, hours and services. No ratings or prices.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
      <PageHeader
        label="Contact"
        title="Find the shop on Baird Place."
        intro="Call, email or drop in during shop hours. We are at 61 Baird Place in St. John's, Newfoundland."
      />
      <ContactSection />
      <CtaBand
        title="Have a question before you book?"
        body="Send the quote form with a few details and we will get back to you during shop hours. For anything urgent, call the shop and we will help right away."
      />
    </>
  );
}
