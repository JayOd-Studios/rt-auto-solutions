import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

/**
 * Branded 404 content, shared by /404/ and the static 404.html that GitHub Pages
 * serves for unknown paths. The transparent logo sits on the dark surface only.
 */
export default function NotFoundContent() {
  return (
    <section className="relative flex min-h-[82svh] items-center overflow-hidden bg-[#060606] pb-20 pt-28 text-white md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_75%_20%,rgba(195,188,187,0.1),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <Image
          src={asset(SITE.logoTransparent)}
          alt=""
          width={1965}
          height={1569}
          className="h-20 w-auto md:h-24"
        />
        <p className="label-mono mt-8 flex items-center gap-3 text-[#c3bcbb]">
          <span aria-hidden="true" className="inline-block h-px w-7 bg-[#c3bcbb]" />
          404 — Page not found
        </p>
        <h1 className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,4.8vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
          We could not find that page.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c3bcbb] md:text-lg">
          The page may have moved, or the link may be wrong. Head back to the home page, or get in
          touch and we will point you in the right direction.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 min-h-12 items-center gap-2 border border-[#c3bcbb]/70 bg-black px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
          >
            Back to Home
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 min-h-12 items-center gap-2 border border-[#c3bcbb]/35 bg-black px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
          >
            Contact us
          </Link>
        </div>

        <nav aria-label="Helpful links" className="mt-10 border-t border-[#c3bcbb]/15 pt-6">
          <p className="label-mono text-[#c3bcbb]">Try one of these</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            {[
              { label: "Services", href: "/services" },
              { label: "Service Details", href: "/service-details" },
              { label: "Request a Quote", href: "/quote" },
              { label: "About us", href: "/about" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center font-mono text-[12px] uppercase tracking-[0.12em] text-[#e8e8e8] underline decoration-[#c3bcbb]/40 underline-offset-4 transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
