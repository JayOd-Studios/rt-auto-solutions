import Link from "next/link";
import { NEED_GROUPS, PRICE_LINE, SERVICE_DETAILS, TIME_LINE } from "@/lib/serviceContent";

const quoteHref = (name: string) => `/quote?service=${encodeURIComponent(name)}`;

const priceShort = "Quoted after inspection";
const timeShort = "Confirmed when you book";

/**
 * Home services ledger: one ruled row per service. Service, what it covers, and
 * the price logic. No icon cards, no invented prices.
 */
export function ServiceLedger() {
  return (
    <div className="border-t border-[#c9cdd2]">
      <div
        aria-hidden="true"
        className="hidden gap-6 border-b border-[#c9cdd2] py-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#55585c] md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.8fr)_minmax(0,0.9fr)_minmax(0,7rem)]"
      >
        <span>Service</span>
        <span>What it covers</span>
        <span>Price</span>
        <span />
      </div>
      <ul>
        {SERVICE_DETAILS.map((service) => (
          <li
            key={service.id}
            className="grid gap-1.5 border-b border-[#c9cdd2] py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.8fr)_minmax(0,0.9fr)_minmax(0,7rem)] md:items-start md:gap-6"
          >
            <div>
              <h3 className="display-mid text-[22px] text-[#141414] md:text-[23px]">
                {service.name}
              </h3>
              <p className="mt-1 text-[14px] leading-snug text-[#55585c]">{service.tag}</p>
            </div>
            <p className="text-[16px] leading-relaxed text-[#141414]">{service.lead}</p>
            <p className="text-[15px] font-medium text-[#141414]">
              <span className="mr-1 font-normal text-[#55585c] md:hidden">Price:</span>
              {priceShort}
            </p>
            <div className="flex flex-wrap items-center gap-x-4">
              <Link href={`/service-details#${service.id}`} className="link-ink text-[15px]">
                Details
              </Link>
              <Link href={quoteHref(service.name)} className="link-ink text-[15px]">
                Quote
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Services page ledger: the same rows grouped by what the driver needs, with
 * what is included, price logic, time logic and links.
 */
export function ServiceLedgerByNeed() {
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {NEED_GROUPS.map((group) => {
        const rows = group.serviceIds
          .map((id) => SERVICE_DETAILS.find((service) => service.id === id))
          .filter((service): service is NonNullable<typeof service> => Boolean(service));

        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <h2
              id={`group-${group.id}`}
              className="display text-[clamp(1.7rem,3vw,2.3rem)] text-[#141414]"
            >
              {group.title}
            </h2>
            <p className="mt-2 max-w-[56ch] text-[16px] leading-relaxed text-[#55585c]">
              {group.line}
            </p>

            <div className="mt-6 border-t border-[#c9cdd2]">
              <div
                aria-hidden="true"
                className="hidden gap-5 border-b border-[#c9cdd2] py-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#55585c] lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.8fr)_minmax(0,0.85fr)_minmax(0,0.85fr)_minmax(0,8rem)]"
              >
                <span>Service</span>
                <span>What is included</span>
                <span>Price</span>
                <span>Time</span>
                <span />
              </div>
              <ul>
                {rows.map((service) => (
                  <li
                    key={service.id}
                    id={service.id}
                    className="grid scroll-mt-28 gap-2 border-b border-[#c9cdd2] py-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.8fr)_minmax(0,0.85fr)_minmax(0,0.85fr)_minmax(0,8rem)] lg:items-start lg:gap-5"
                  >
                    <div>
                      <h3 className="display-mid text-[22px] text-[#141414]">{service.name}</h3>
                      <p className="mt-1 text-[14px] leading-snug text-[#55585c]">
                        {service.tag}
                      </p>
                    </div>
                    <ul className="space-y-1 text-[15px] leading-relaxed text-[#141414]">
                      {service.diagnosis.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="text-[15px] text-[#141414]">
                      <span className="mr-1 text-[#55585c] lg:hidden">Price: </span>
                      {priceShort}
                    </p>
                    <p className="text-[15px] text-[#141414]">
                      <span className="mr-1 text-[#55585c] lg:hidden">Time: </span>
                      {timeShort}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4">
                      <Link
                        href={`/service-details#${service.id}`}
                        className="link-ink text-[15px]"
                      >
                        Details
                      </Link>
                      <Link href={quoteHref(service.name)} className="link-ink text-[15px]">
                        Quote
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <p className="max-w-[72ch] border-l-[3px] border-[#141414] pl-4 text-[16px] leading-relaxed text-[#141414]">
        <strong className="font-semibold">Price and time.</strong> {PRICE_LINE} {TIME_LINE}
      </p>
    </div>
  );
}
