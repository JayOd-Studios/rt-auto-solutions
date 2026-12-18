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
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-dark/96 px-3 pb-[calc(0.55rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-12px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-[1.15fr_1fr] gap-2.5">
        <a
          href={SITE.phoneHref}
          aria-label={`Call RT Auto Solutions at ${SITE.phoneDisplay}`}
          className="flex min-h-[52px] items-center justify-center gap-2.5 border border-white/15 bg-surface-dark px-2.5 text-white transition-colors active:bg-[#303030] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
        >
          <Phone aria-hidden="true" className="size-4 shrink-0 text-accent-on-dark" />
          <span className="flex flex-col leading-tight">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-dark">
              Call the shop
            </span>
            <span className="whitespace-nowrap font-display text-[17px] uppercase leading-none tracking-[0.02em] text-white">
              +1 (709) 351-2408
            </span>
          </span>
        </a>
        <a
          href="#quote"
          className="flex min-h-[52px] items-center justify-center gap-1.5 bg-accent px-2 font-mono text-[10.5px] font-bold uppercase leading-tight tracking-[0.1em] text-white transition-colors active:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
        >
          Request a Quote
          <span aria-hidden="true" className="text-sm leading-none">
            →
          </span>
        </a>
      </div>
    </div>
  );
}
