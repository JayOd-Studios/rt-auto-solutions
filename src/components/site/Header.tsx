"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BASE_PATH, asset } from "@/lib/asset";
import { CONTACT_LINK, MORE_LINKS, NAV_LINKS, SITE } from "@/lib/site";

function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia("(min-width: 1024px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

/** Route path without basePath or trailing slash, for active-link checks. */
function useRoutePath() {
  const pathname = usePathname() || "/";
  let path = pathname;
  if (BASE_PATH && path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length) || "/";
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path || "/";
}

const navLinkClass =
  "relative inline-flex min-h-11 items-center rounded-full px-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#e8e8e8]/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]";

/**
 * EFFECT: "Header Shrink" — Motion animates the fixed black gradient header height
 * as the page scrolls (88→64 desktop, 68→56 mobile). The logo sits on pure black,
 * so its background blends in. The "More info" dropdown is a rounded dark panel.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [morePath, setMorePath] = useState<string | null>(null);
  const isDesktop = useIsDesktop();
  const path = useRoutePath();
  const menuOpen = menuPath === path;
  const moreOpen = morePath === path;
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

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

  const headerHeight = scrolled ? (isDesktop ? 64 : 56) : isDesktop ? 88 : 68;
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
        className={cn(navLinkClass, active && "text-white")}
      >
        {label}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-2 h-px origin-left rounded-full bg-[linear-gradient(90deg,#f2f2f2,#c3bcbb,#8a8a8a)] transition-transform duration-300",
            active ? "scale-x-100" : "scale-x-0",
          )}
        />
      </Link>
    );
  };

  return (
    <motion.header
      initial={false}
      animate={{ height: headerHeight }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 bg-[linear-gradient(180deg,#0b0b0b_0%,#000000_100%)] shadow-[0_1px_0_0_rgba(195,188,187,0.18)]"
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-3 px-5 md:px-8">
        <Link
          href="/"
          aria-label="RT Auto Solutions Inc. — home"
          className="flex min-h-11 shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb]"
        >
          <Image
            src={asset(SITE.logoOnBlack)}
            alt="RT Auto Solutions Inc."
            width={1401}
            height={1110}
            priority
            className="h-11 w-auto md:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => desktopLink(link.label, link.href))}

          <div ref={moreRef} className="relative">
            <button
              ref={moreButtonRef}
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="true"
              aria-controls="more-info-menu"
              onClick={() => setMorePath(moreOpen ? null : path)}
              className={cn(navLinkClass, "gap-1.5", (moreOpen || moreActive) && "text-white")}
            >
              More info
              <ChevronDown
                aria-hidden="true"
                className={cn("size-3.5 transition-transform duration-200", moreOpen && "rotate-180")}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-2 h-px origin-left rounded-full bg-[linear-gradient(90deg,#f2f2f2,#c3bcbb,#8a8a8a)] transition-transform duration-300",
                  moreActive ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  id="more-info-menu"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[#c3bcbb]/25 bg-[linear-gradient(180deg,#161616_0%,#070707_100%)] p-2 shadow-[0_28px_56px_-16px_rgba(0,0,0,0.9)]"
                >
                  <ul aria-label="More info" className="flex flex-col gap-0.5">
                    {MORE_LINKS.map((link) => {
                      const active = isActive(link.href);
                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setMorePath(null)}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex min-h-11 items-center rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c3bcbb]",
                              active
                                ? "bg-[linear-gradient(180deg,#f2f2f2_0%,#c3bcbb_55%,#8a8a8a_100%)] text-[#1a1a1a]"
                                : "text-[#e8e8e8]/85 hover:bg-[#c3bcbb]/15 hover:text-white",
                            )}
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {desktopLink(CONTACT_LINK.label, CONTACT_LINK.href)}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden min-h-11 items-center gap-2 rounded-full px-2 font-mono text-[12px] font-medium tracking-[0.03em] text-[#e8e8e8] transition-colors hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3bcbb] xl:inline-flex"
          >
            <Phone aria-hidden="true" className="size-3.5 text-[#c3bcbb]" />
            {SITE.phoneDisplay}
          </a>

          <Link
            href="/quote"
            aria-current={quoteActive ? "page" : undefined}
            className={cn(
              "btn-metal hidden h-11 min-h-11 px-5 sm:inline-flex",
              quoteActive && "btn-metal-active",
            )}
          >
            Request a Quote
          </Link>

          <a
            href={SITE.phoneHref}
            aria-label={`Call RT Auto Solutions at ${SITE.phoneDisplay}`}
            className="grid size-11 place-items-center rounded-full border border-[#c3bcbb]/30 text-[#e8e8e8] transition-colors hover:border-[#c3bcbb] hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb] xl:hidden"
          >
            <Phone aria-hidden="true" className="size-4" />
          </a>

          <button
            type="button"
            onClick={() => setMenuPath(menuOpen ? null : path)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-[#c3bcbb]/30 text-[#e8e8e8] transition-colors hover:border-[#c3bcbb] hover:text-[#c3bcbb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb] lg:hidden"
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
        {menuOpen && !isDesktop && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full max-h-[calc(100svh-56px)] overflow-y-auto rounded-b-3xl border-t border-[#c3bcbb]/15 bg-[linear-gradient(180deg,#111111_0%,#050505_100%)] shadow-[0_28px_56px_-12px_rgba(0,0,0,0.85)] lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-5 pb-6 pt-2 md:px-8">
              {[...NAV_LINKS, CONTACT_LINK].map((link, index) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuPath(null)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-[52px] items-center justify-between border-b border-[#c3bcbb]/10 font-display text-xl font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]",
                      active ? "text-[#c3bcbb]" : "text-white hover:text-[#c3bcbb]",
                    )}
                  >
                    {link.label}
                    <span className="label-mono text-[#c3bcbb]">0{index + 1}</span>
                  </Link>
                );
              })}

              <p className="label-mono mt-5 text-[#c3bcbb]">More info</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {MORE_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuPath(null)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[48px] items-center rounded-full border px-4 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]",
                        active
                          ? "border-transparent bg-[linear-gradient(180deg,#f2f2f2_0%,#c3bcbb_55%,#8a8a8a_100%)] text-[#1a1a1a]"
                          : "border-[#c3bcbb]/25 text-[#e8e8e8] hover:border-[#c3bcbb] hover:text-[#c3bcbb]",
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
                  className="btn-metal-ghost min-h-[52px] px-3 text-[10.5px] tracking-[0.08em]"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  Call the shop
                </a>
                <Link
                  href="/quote"
                  onClick={() => setMenuPath(null)}
                  aria-current={quoteActive ? "page" : undefined}
                  className={cn(
                    "btn-metal min-h-[52px] px-3 text-[10.5px] tracking-[0.1em]",
                    quoteActive && "btn-metal-active",
                  )}
                >
                  Request a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
