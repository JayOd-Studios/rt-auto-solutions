import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/site/CtaBand";
import { asset } from "@/lib/asset";
import { PHOTOS, SERVICE_PHOTO } from "@/lib/photos";
import { PRICE_LINE, SERVICE_DETAILS, TIME_LINE } from "@/lib/serviceContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Service Details",
  description:
    "A closer look at each service at RT Auto Solutions in St. John's, NL: symptoms, what we check, the fix, how the price is set and a direct link to request a quote for that service.",
  path: "/service-details",
});

const quoteHref = (name: string) => `/quote?service=${encodeURIComponent(name)}`;

export default function ServiceDetailsPage() {
  return (
    <>
      <PageHeader
        title="Service details"
        intro="What each service is for, what we check, what the fix involves, how the price is set and how long it takes to confirm. Each quote button opens the form with that service ready to go."
      />

      <section className="bg-[#f7f7f5] pb-12 pt-8 md:pb-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <nav aria-label="Services on this page">
            <h2 className="text-[14px] font-semibold text-[#55585c]">On this page</h2>
            <ul className="mt-1 flex flex-wrap gap-x-6">
              {SERVICE_DETAILS.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="link-ink text-[15px] text-[#141414]"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 md:mt-10">
            {SERVICE_DETAILS.map((service) => {
              const photoKey = SERVICE_PHOTO[service.id];
              const photo = photoKey ? PHOTOS[photoKey] : undefined;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  aria-labelledby={`${service.id}-heading`}
                  className="grid scroll-mt-28 gap-8 border-t border-[#c9cdd2] py-10 md:py-14 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="lg:col-span-7">
                    <h2
                      id={`${service.id}-heading`}
                      className="display text-[clamp(1.9rem,3.6vw,2.8rem)] text-[#141414]"
                    >
                      {service.name}
                    </h2>
                    <p className="mt-2 text-[15px] text-[#55585c]">{service.tag}</p>
                    <p className="mt-4 max-w-[58ch] text-[18px] leading-relaxed text-[#2b2e31] md:text-[19px]">
                      {service.lead}
                    </p>

                    <dl className="mt-6 border-t border-[#c9cdd2] text-[16px] leading-relaxed">
                      <div className="grid gap-1 border-b border-[#c9cdd2] py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                        <dt className="font-semibold text-[#141414]">You notice</dt>
                        <dd className="text-[#2b2e31]">
                          <ul className="space-y-1">
                            {service.symptoms.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div className="grid gap-1 border-b border-[#c9cdd2] py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                        <dt className="font-semibold text-[#141414]">What we check</dt>
                        <dd className="text-[#2b2e31]">
                          <ul className="space-y-1">
                            {service.diagnosis.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div className="grid gap-1 border-b border-[#c9cdd2] py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                        <dt className="font-semibold text-[#141414]">The fix</dt>
                        <dd className="text-[#2b2e31]">{service.fix}</dd>
                      </div>
                      <div className="grid gap-1 border-b border-[#c9cdd2] py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                        <dt className="font-semibold text-[#141414]">Price</dt>
                        <dd className="text-[#2b2e31]">{PRICE_LINE}</dd>
                      </div>
                      <div className="grid gap-1 border-b border-[#c9cdd2] py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                        <dt className="font-semibold text-[#141414]">Time</dt>
                        <dd className="text-[#2b2e31]">{TIME_LINE}</dd>
                      </div>
                    </dl>

                    {service.faqs.length > 0 && (
                      <div className="faq mt-6 border-t border-[#c9cdd2]">
                        {service.faqs.map((item) => (
                          <details key={item.q} className="border-b border-[#c9cdd2]">
                            <summary>
                              <span className="text-[17px] font-semibold text-[#141414]">
                                {item.q}
                              </span>
                              <span className="faq-mark" aria-hidden="true" />
                            </summary>
                            <p className="max-w-[65ch] pb-5 text-[16px] leading-relaxed text-[#55585c]">
                              {item.a}
                            </p>
                          </details>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <Link
                        href={quoteHref(service.name)}
                        aria-label={`Get a quote for ${service.name}`}
                        className="btn btn-orange"
                      >
                        Get a quote
                        <span aria-hidden="true">→</span>
                      </Link>
                      <a href="#top" className="link-ink text-[15px] text-[#141414]">
                        Back to top ↑
                      </a>
                    </div>
                  </div>

                  <aside className="lg:col-span-5">
                    {photo ? (
                      <figure>
                        <div className="photo aspect-[4/3] w-full">
                          <Image
                            src={asset(photo.src)}
                            alt={photo.alt}
                            fill
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-2 text-[14px] text-[#55585c]">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    ) : (
                      <div className="on-dark rounded-[10px] bg-[#1b1d1f] p-6 text-white">
                        <h3 className="display-mid text-[24px] text-white">
                          Basic electrical diagnostics only
                        </h3>
                        <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-[#c9cdd2]">
                          Starting, charging, battery and lighting concerns. Tell us what is
                          happening and we will say plainly whether it is something we can take
                          on.
                        </p>
                      </div>
                    )}
                  </aside>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
