import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Sticky mobile action bar: tap-to-call and request-a-quote.
 * EFFECT: "Sticky Bar" — fixed panel that stays above the page on small screens.
 */
export default function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#c3bcbb]/20 bg-black/96 px-3 pb-[calc(0.55rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-12px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-[1.15fr_1fr] gap-2.5">
        <a
          href={SITE.phoneHref}
          aria-label={`Call RT Auto Solutions at ${SITE.phoneDisplay}`}
          className="flex min-h-[52px] items-center justify-center gap-2.5 border border-[#c3bcbb]/30 bg-black px-2.5 text-white transition-colors active:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
        >
          <Phone aria-hidden="true" className="size-4 shrink-0 text-[#c3bcbb]" />
          <span className="flex flex-col leading-tight">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#c3bcbb]">
              Call the shop
            </span>
            <span className="whitespace-nowrap font-display text-[16px] font-semibold leading-none tracking-[-0.01em] text-white">
              +1 (709) 351-2408
            </span>
          </span>
        </a>
        <Link
          href="/quote"
          className="flex min-h-[52px] items-center justify-center gap-1.5 border border-[#c3bcbb]/70 bg-black px-2 font-mono text-[10.5px] font-bold uppercase leading-tight tracking-[0.1em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black active:bg-[#c3bcbb] active:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
        >
          Request a Quote
          <span aria-hidden="true" className="text-sm leading-none">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
