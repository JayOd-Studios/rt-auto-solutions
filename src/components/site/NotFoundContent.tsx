import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { ELECTRICAL_SERVICE } from "@/lib/services";

/**
 * Plain 404 content, shared by /404/ and the static 404.html that GitHub Pages
 * serves for unknown paths. Helpful links, call, hours and home. No decoration.
 */
export default function NotFoundContent() {
  const serviceNames = [...SERVICES.map((service) => service.name), ELECTRICAL_SERVICE.name];

  return (
    <section className="bg-[#f7f7f5]">
      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
        <p className="display text-[clamp(4rem,11vw,8rem)] leading-none text-[#55585c]" aria-hidden="true">
          404
        </p>
        <h1 className="display mt-4 max-w-[14ch] text-[clamp(2.2rem,4.8vw,3.6rem)] text-[#141414]">
          We could not find that page.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[18px] leading-relaxed text-[#55585c]">
          The page may have moved, or the link may be wrong. Head back to the home page, or call
          the shop and we will point you in the right direction.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/" className="btn btn-ink">
            Go to the home page
          </Link>
          <a href={SITE.phoneHref} className="btn btn-orange">
            <Phone aria-hidden="true" className="size-4 shrink-0" />
            Call {SITE.phoneDisplay}
          </a>
        </div>

        <div className="mt-12 grid gap-8 border-t border-[#c9cdd2] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[#141414]">Services</h2>
            <ul className="mt-2 space-y-1 text-[15px] leading-relaxed text-[#55585c]">
              {serviceNames.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <Link href="/services" className="link-ink mt-2 text-[15px]">
              See all services
            </Link>
          </div>
          <div>
            <h2 className="text-[16px] font-semibold text-[#141414]">Hours</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#55585c]">
              Mon–Fri · 9:00 AM – 6:00 PM
              <br />
              Sat–Sun · Closed
              <br />
              Newfoundland time
            </p>
          </div>
          <div>
            <h2 className="text-[16px] font-semibold text-[#141414]">Call or email</h2>
            <p className="mt-2 text-[15px] leading-relaxed">
              <a href={SITE.phoneHref} className="inline-flex min-h-11 items-center font-medium text-[#141414] underline underline-offset-4">
                {SITE.phoneDisplay}
              </a>
              <br />
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-11 items-center break-all text-[#141414] underline underline-offset-4"
              >
                {SITE.email}
              </a>
            </p>
          </div>
          <div>
            <h2 className="text-[16px] font-semibold text-[#141414]">Visit</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#55585c]">
              61 Baird Place
              <br />
              St. John&apos;s, NL A1B 2A7
            </p>
            <Link href="/contact" className="link-ink mt-2 text-[15px]">
              Contact and map
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
