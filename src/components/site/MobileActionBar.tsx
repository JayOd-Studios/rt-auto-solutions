import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Sticky mobile action bar: tap-to-call and request-a-quote, both pill buttons.
 * EFFECT: "Sticky Bar" — fixed panel that stays above the page on small screens.
 */
export default function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-[#c3bcbb]/25 bg-[linear-gradient(180deg,#111111_0%,#000000_100%)] px-3 pb-[calc(0.55rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-16px_36px_-14px_rgba(0,0,0,0.85)] md:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-[1.15fr_1fr] gap-2.5">
        <a
          href={SITE.phoneHref}
          aria-label={`Call RT Auto Solutions at ${SITE.phoneDisplay}`}
          className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#c3bcbb]/35 bg-[linear-gradient(180deg,#1c1c1c_0%,#080808_100%)] px-3 text-white transition-colors active:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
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
        <Link href="/quote" className="btn-metal min-h-[52px] px-3 text-[10.5px] tracking-[0.1em]">
          Request a Quote
          <span aria-hidden="true" className="text-sm leading-none">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
