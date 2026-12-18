"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MobileActionBar from "@/components/site/MobileActionBar";
import { Toaster } from "@/components/ui/sonner";

/**
 * Shared site chrome for every route: skip link, header, footer, sticky mobile
 * bar and toasts. MotionConfig makes every Motion animation follow the visitor's
 * reduced-motion setting.
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:inline-flex focus:min-h-11 focus:items-center focus:bg-[#c3bcbb] focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.14em] focus:text-[#1a1a1a]"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col pb-[72px] md:pb-0">
        <Header />
        <main id="main" className="flex-1">
          {children}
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
              "cn-toast !rounded-none !border !border-[#c3bcbb]/25 !bg-black !text-white !shadow-2xl",
            description: "!text-[#c3bcbb]",
            actionButton: "!bg-[#c3bcbb] !text-[#1a1a1a]",
            cancelButton: "!bg-black !text-white",
          },
        }}
      />
    </MotionConfig>
  );
}
