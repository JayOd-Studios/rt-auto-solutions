import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Sticky mobile bar: Call | Quote | Directions. Call and Quote use the flat
 * safety orange / ink fills; Directions is a white outline on graphite.
 * Every target is at least 48px tall.
 */
export default function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="on-dark fixed inset-x-0 bottom-0 z-50 border-t border-[#c9cdd2]/30 bg-[#1b1d1f] px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-3 gap-2">
        <a
          href={SITE.phoneHref}
          aria-label={`Call RT Auto Solutions at ${SITE.phoneDisplay}`}
          className="btn btn-orange min-h-[48px] px-2 text-[15px]"
        >
          <Phone aria-hidden="true" className="size-4 shrink-0" />
          Call
        </a>
        <Link href="/quote" className="btn btn-line-light min-h-[48px] px-2 text-[15px]">
          Quote
        </Link>
        <a
          href={SITE.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Directions to 61 Baird Place, St. John's"
          className="btn btn-line-light min-h-[48px] px-2 text-[15px]"
        >
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          Directions
        </a>
      </div>
    </div>
  );
}
