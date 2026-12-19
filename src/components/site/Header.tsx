"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ChevronDown, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BASE_PATH, asset } from "@/lib/asset";
import { CONTACT_LINK, MORE_LINKS, NAV_LINKS, SITE } from "@/lib/site";

/** Route path without basePath or trailing slash, for active-link checks. */
function useRoutePath() {
  const pathname = usePathname() || "/";
  let path = pathname;
  if (BASE_PATH && path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length) || "/";
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path || "/";
}

const NAV_TEXT =
  "relative inline-flex min-h-11 items-center px-1 text-[15px] font-medium text-[#f7f7f5]/85 transition-colors hover:text-white";

/**
 * Graphite header with a thin hairline base. On the home page a utility strip
 * above the nav shows the address, hours and phone, then scrolls away while the
 * nav stays stuck to the top. The black-background logo is blended onto the
 * graphite with screen so no black box shows. The "More info" dropdown is a
 * flat ink panel with a hairline border and 10px corners.
 */
export default function Header() {
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [morePath, setMorePath] = useState<string | null>(null);
  const path = useRoutePath();
  const menuOpen = menuPath === path;
  const moreOpen = morePath === path;
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const isHome = path === "/";

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMorePath(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMorePath(null);
        moreButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  const isActive = (href: string) => path === href;
  const moreActive = MORE_LINKS.some((link) => path === link.href);
  const quoteActive = path === "/quote";

  const desktopLink = (label: string, href: string) => {
    const active = isActive(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(NAV_TEXT, active && "text-white")}
      >
        {label}
        {active && (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-1.5 h-[3px] bg-[#e85d04]" />
        )}
      </Link>
    );
  };

  return (
    <>
      {isHome && (
        <div className="bg-[#141414] text-[#f7f7f5]" data-top-strip>
          <div className="mx-auto flex min-h-9 max-w-[1200px] flex-wrap items-center justify-between gap-x-6 px-5 py-1 text-[13px] md:px-8">
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-[#f7f7f5]/90 transition-colors hover:text-white"
            >
              <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
              61 Baird Place, St. John&apos;s, NL A1B 2A7
            </a>
            <span className="hidden items-center gap-1.5 text-[#f7f7f5]/90 sm:inline-flex">
              <Clock aria-hidden="true" className="size-3.5 shrink-0" />
              Mon–Fri 9:00 AM – 6:00 PM
            </span>
            <a
              href={SITE.phoneHref}
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-white transition-colors hover:text-[#e85d04]"
            >
              <Phone aria-hidden="true" className="size-3.5 shrink-0" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      <header className="on-dark sticky top-0 z-40 border-b border-[#c9cdd2]/25 bg-[#1b1d1f]">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-3 px-5 md:h-[76px] md:px-8">
          <Link
            href="/"
            aria-label="RT Auto Solutions Inc. — home"
            className="flex min-h-11 shrink-0 items-center"
          >
            <Image
              src={asset(SITE.logoOnBlack)}
              alt="RT Auto Solutions Inc."
              width={1401}
              height={1110}
              priority
              className="h-12 w-auto mix-blend-screen md:h-[52px]"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_LINKS.map((link) => desktopLink(link.label, link.href))}

            <div ref={moreRef} className="relative">
              <button
                ref={moreButtonRef}
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls="more-info-menu"
                onClick={() => setMorePath(moreOpen ? null : path)}
                className={cn(NAV_TEXT, "gap-1.5", (moreOpen || moreActive) && "text-white")}
              >
                More info
                <ChevronDown
                  aria-hidden="true"
                  className={cn("size-4 transition-transform duration-200", moreOpen && "rotate-180")}
                />
                {moreActive && (
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-1.5 h-[3px] bg-[#e85d04]" />
                )}
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <m.div
                    id="more-info-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full z-50 mt-2 w-60 rounded-[10px] border border-[#c9cdd2]/30 bg-[#141414] p-1.5"
                  >
                    <ul aria-label="More info" className="flex flex-col">
                      {MORE_LINKS.map((link) => {
                        const active = isActive(link.href);
                        return (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setMorePath(null)}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "flex min-h-11 items-center rounded-[4px] px-3 text-[15px] transition-colors",
                                active
                                  ? "font-semibold text-[#e85d04]"
                                  : "text-[#f7f7f5]/90 hover:bg-[#2a2d30] hover:text-white",
                              )}
                            >
                              {link.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {desktopLink(CONTACT_LINK.label, CONTACT_LINK.href)}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE.phoneHref}
              className="hidden min-h-11 items-center gap-2 text-[15px] font-medium text-[#f7f7f5] transition-colors hover:text-[#e85d04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:inline-flex"
            >
              <Phone aria-hidden="true" className="size-4" />
              {SITE.phoneDisplay}
            </a>

            <Link
              href="/quote"
              aria-current={quoteActive ? "page" : undefined}
              className={cn(
                "btn btn-orange btn-sm hidden min-h-11 sm:inline-flex",
                quoteActive && "underline decoration-2 underline-offset-4",
              )}
            >
              Get a quote
            </Link>

            <button
              type="button"
              onClick={() => setMenuPath(menuOpen ? null : path)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-[6px] border border-[#c9cdd2]/50 text-[#f7f7f5] transition-colors hover:border-white hover:text-white lg:hidden"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <m.div
              id="mobile-menu"
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full max-h-[calc(100svh-68px)] overflow-y-auto border-t border-[#c9cdd2]/25 bg-[#141414] lg:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col px-5 pb-6 pt-2 md:px-8">
                {[...NAV_LINKS, CONTACT_LINK].map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuPath(null)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[52px] items-center border-b border-[#c9cdd2]/15 text-[20px] font-semibold tracking-[-0.01em] transition-colors",
                        active ? "text-[#e85d04]" : "text-[#f7f7f5] hover:text-white",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#c9cdd2]">
                  More info
                </p>
                <div className="mt-1 flex flex-col">
                  {MORE_LINKS.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-[48px] items-center border-b border-[#c9cdd2]/10 text-[16px] transition-colors",
                          active ? "font-semibold text-[#e85d04]" : "text-[#f7f7f5]/90 hover:text-white",
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE.phoneHref}
                    onClick={() => setMenuPath(null)}
                    className="btn btn-orange min-h-[52px] px-3"
                  >
                    <Phone aria-hidden="true" className="size-4" />
                    Call
                  </a>
                  <Link
                    href="/quote"
                    onClick={() => setMenuPath(null)}
                    className="btn btn-line-light min-h-[52px] px-3"
                  >
                    Get a quote
                  </Link>
                </div>
              </nav>
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
