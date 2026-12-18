"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";

function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia("(min-width: 768px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );
}

/**
 * EFFECT: "Header Shrink" — Motion animates the fixed header height and wordmark
 * scale as the page scrolls; the mobile menu opens with a height + opacity tween.
 * The header is fixed, so the shrink never moves the page content.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDesktop = useIsDesktop();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const headerHeight = scrolled ? (isDesktop ? 64 : 56) : isDesktop ? 88 : 68;

  // Close the mobile menu first, then scroll to the section. Closing the panel
  // unmounts the link, so we scroll ourselves instead of relying on the hash jump.
  const goToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", href);
    }, 30);
  };

  return (
    <motion.header
      initial={false}
      animate={{ height: headerHeight }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-40",
        scrolled
          ? "bg-dark/95 shadow-[0_1px_0_0_rgba(255,255,255,0.14)] backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-3 px-5 md:px-10">
        <a
          href="#top"
          aria-label="RT Auto Solutions — back to top"
          className="group flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
        >
          <motion.span
            initial={false}
            animate={{ scale: scrolled ? 0.9 : 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid size-9 shrink-0 place-items-center bg-accent font-display text-lg leading-none text-white"
            aria-hidden="true"
          >
            RT
            <span className="absolute -right-1 -top-1 size-2 bg-dark" />
          </motion.span>
          <span className="flex flex-col leading-none">
            <motion.span
              initial={false}
              animate={{ fontSize: scrolled ? "1.05rem" : isDesktop ? "1.3rem" : "1.1rem" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="block whitespace-nowrap font-display uppercase leading-none tracking-[0.02em] text-white"
            >
              RT Auto <span className="text-accent-on-dark">Solutions</span>
            </motion.span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-muted-dark sm:block">
              St. John&apos;s · Newfoundland
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-11 items-center font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-accent-on-dark transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden min-h-11 items-center gap-2 px-2 font-mono text-[12px] font-medium tracking-[0.04em] text-white transition-colors hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-on-dark md:inline-flex"
          >
            <Phone aria-hidden="true" className="size-3.5 text-accent-on-dark" />
            {SITE.phoneDisplay}
          </a>

          <a
            href="#quote"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hidden h-11 min-h-11 items-center rounded-none bg-accent px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-[background-color] hover:bg-accent-dark hover:text-white focus-visible:ring-2 focus-visible:ring-accent-on-dark sm:inline-flex",
            )}
          >
            Request a Quote
          </a>

          <a
            href={SITE.phoneHref}
            aria-label={`Call RT Auto Solutions at ${SITE.phoneDisplay}`}
            className="grid size-11 place-items-center border border-white/25 text-white transition-colors hover:border-accent-on-dark hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark md:hidden"
          >
            <Phone aria-hidden="true" className="size-4" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center border border-white/25 text-white transition-colors hover:border-accent-on-dark hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark lg:hidden"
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
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-t border-white/12 bg-dark/98 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-5 pb-5 pt-2 md:px-10">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => goToSection(event, link.href)}
                  className="flex min-h-[52px] items-center justify-between border-b border-white/10 font-display text-2xl uppercase tracking-wide text-white transition-colors hover:text-accent-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
                >
                  {link.label}
                  <span className="label-mono text-accent-on-dark">0{index + 1}</span>
                </a>
              ))}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={SITE.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[52px] items-center justify-center gap-2 border border-white/25 px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white focus-visible:outline-2 focus-visible:outline-accent-on-dark"
                >
                  <Phone aria-hidden="true" className="size-4 text-accent-on-dark" />
                  Call the shop
                </a>
                <a
                  href="#quote"
                  onClick={(event) => goToSection(event, "#quote")}
                  className="flex min-h-[52px] items-center justify-center bg-accent px-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
                >
                  Request a Quote
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
