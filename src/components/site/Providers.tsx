"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MobileActionBar from "@/components/site/MobileActionBar";
import SmoothScroll from "@/components/site/SmoothScroll";
import { Toaster } from "@/components/ui/sonner";

/**
 * Shared site chrome for every route: desktop smooth scroll, skip link, header,
 * footer, sticky mobile bar and toasts. LazyMotion loads only the small animation
 * set used by the menu, the service list and the quote form. MotionConfig makes
 * every animation follow the visitor's reduced-motion setting.
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <SmoothScroll />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-[6px] focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#141414]"
        >
          Skip to main content
        </a>

        <div className="flex min-h-screen flex-col pb-[76px] md:pb-0">
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>

        <MobileActionBar />

        <Toaster
          position="top-center"
          theme="light"
          toastOptions={{
            classNames: {
              toast:
                "cn-toast !border !border-[#c9cdd2] !bg-[#1b1d1f] !text-white",
              description: "!text-[#c9cdd2]",
              actionButton: "!rounded-[6px] !bg-white !text-[#141414]",
              cancelButton: "!rounded-[6px] !bg-[#141414] !text-white",
            },
          }}
        />
      </LazyMotion>
    </MotionConfig>
  );
}
