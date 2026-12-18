"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TickerStrip from "@/components/site/TickerStrip";
import ServicesSection from "@/components/site/ServicesSection";
import WhySection from "@/components/site/WhySection";
import ProcessSection from "@/components/site/ProcessSection";
import QuoteSection from "@/components/site/QuoteSection";
import ContactSection from "@/components/site/ContactSection";
import Footer from "@/components/site/Footer";
import MobileActionBar from "@/components/site/MobileActionBar";
import { Toaster } from "@/components/ui/sonner";

export default function SiteShell() {
  const [selection, setSelection] = useState({ service: "", nonce: 0 });

  /**
   * Service rows call this: pre-fill the service on the quote form,
   * bring the form into view and put the cursor in the first field.
   */
  const requestQuote = useCallback((serviceName?: string) => {
    if (serviceName) {
      setSelection((prev) => ({ service: serviceName, nonce: prev.nonce + 1 }));
    }

    const quote = document.getElementById("quote");
    if (!quote) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    quote.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

    window.setTimeout(
      () => {
        const firstField = document.getElementById("quote-name");
        if (firstField instanceof HTMLElement) firstField.focus({ preventScroll: true });
      },
      reduce ? 60 : 520,
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:inline-flex focus:min-h-11 focus:items-center focus:bg-accent focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.14em] focus:text-white"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col pb-[72px] md:pb-0">
        <Header />

        <main id="main" className="flex-1">
          <Hero />
          <TickerStrip />
          <ServicesSection onRequestQuote={requestQuote} />
          <WhySection />
          <ProcessSection />
          <QuoteSection
            selection={selection}
            onServiceChange={(service) =>
              setSelection((prev) => ({ ...prev, service }))
            }
          />
          <ContactSection />
        </main>

        <Footer />
      </div>

      <MobileActionBar />

      <Toaster
        position="top-center"
        theme="dark"
        toastOptions={{
          classNames: {
            toast:
              "cn-toast !rounded-none !border !border-white/15 !bg-surface-dark !text-white !shadow-2xl",
            description: "!text-muted-dark",
            actionButton: "!bg-accent !text-white",
            cancelButton: "!bg-dark !text-white",
          },
        }}
      />
    </MotionConfig>
  );
}
