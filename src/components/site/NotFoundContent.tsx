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
    <section className="section-dark relative mx-3 my-6 flex min-h-[78svh] items-center overflow-hidden rounded-[2rem] pb-16 pt-28 text-white md:mx-6 md:my-8 md:rounded-[2.5rem] md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_78%_18%,rgba(195,188,187,0.16),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <Image
          src={asset(SITE.logoTransparent)}
          alt=""
          width={1965}
          height={1569}
          className="logo-glow h-20 w-auto md:h-24"
        />
        <p className="pill-metal mt-8">404 — Page not found</p>
        <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.1rem,4.8vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
          We could not find that page.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c3bcbb] md:text-lg">
          The page may have moved, or the link may be wrong. Head back to the home page, or get in
          touch and we will point you in the right direction.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/" className="btn-metal">
            Back to Home
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/contact" className="btn-metal-ghost">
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
                  className="inline-flex min-h-11 items-center rounded-full font-mono text-[12px] uppercase tracking-[0.12em] text-[#e8e8e8] underline decoration-[#c3bcbb]/40 underline-offset-4 transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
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
