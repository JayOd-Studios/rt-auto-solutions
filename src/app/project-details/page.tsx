import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { ServiceLedger } from "@/components/site/ServiceLedger";
import { PROCESS_STEPS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Recent Work",
  description:
    "Recent work at RT Auto Solutions in St. John's, NL. Real job write-ups are added as customers agree to share them. In the meantime, see the work we take on and how a job moves through the shop.",
  path: "/project-details",
});

/**
 * Project Details. No real job write-ups exist yet, so this page shows an honest
 * empty state instead of invented projects, plus the work we take on and the
 * process every job follows. Real jobs go here: vehicle, problem, found, fixed,
 * time and photos.
 */
export default function ProjectDetailsPage() {
  return (
    <>
      <PageHeader
        title="Recent work"
        intro="Real jobs from our bays: the vehicle, the problem the driver described, what we found, what we fixed, how long it took and photos."
      />

      <section className="bg-[#f7f7f5] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="max-w-[72ch] border border-[#c9cdd2] bg-white p-6 md:p-8">
            <h2 className="display-mid text-[26px] text-[#141414]">
              No job write-ups published yet.
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#2b2e31]">
              We will add real jobs to this page as customers agree to share them. Each write-up
              will show the vehicle, the problem, what we found, what we fixed, how long it took
              and photos.
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-[#55585c]">
              In the meantime, here is the work we take on and how a job moves through the shop.
            </p>
          </div>

          <div className="mt-12 md:mt-16">
            <h2 className="display text-[clamp(1.9rem,3.6vw,2.8rem)] text-[#141414]">
              The work we take on.
            </h2>
            <p className="mt-2 max-w-[56ch] text-[17px] leading-relaxed text-[#55585c]">
              Eight kinds of work, all makes and models. Price is quoted after inspection.
            </p>
            <div className="mt-7">
              <ServiceLedger />
            </div>
          </div>

          <div className="mt-12 md:mt-16">
            <h2 className="display text-[clamp(1.9rem,3.6vw,2.8rem)] text-[#141414]">
              How a job moves through the shop.
            </h2>
            <ol className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              {PROCESS_STEPS.map((step) => (
                <li key={step.n} className="border-t-2 border-[#141414] pt-4">
                  <span
                    className="display block text-[40px] leading-none text-[#141414]"
                    aria-hidden="true"
                  >
                    {step.n}
                  </span>
                  <h3 className="display-mid mt-2 text-[23px] text-[#141414]">{step.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-[#55585c]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-10 text-[16px] leading-relaxed text-[#55585c]">
            Have a job you would like us to look at?{" "}
            <Link href="/quote" className="link-ink text-[#141414]">
              Send the quote form
            </Link>{" "}
            or call the shop.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
