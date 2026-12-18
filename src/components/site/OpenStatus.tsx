"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getOpenState, type OpenState } from "@/lib/hours";

/**
 * EFFECT: "Hours Pulse" — live open/closed pill. State is computed in
 * America/St_Johns from the real hours (Mon–Fri, 9:00–18:00) and refreshed
 * every 30 seconds. Text always says open/closed, so colour is never the only signal.
 */
export default function OpenStatus({ className }: { className?: string }) {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const update = () => setState(getOpenState());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const open = state?.open ?? false;

  return (
    <div
      className={cn("flex flex-col gap-1", className)}
      role="status"
      aria-live="polite"
      data-open-status
      data-open={state ? String(state.open) : "loading"}
    >
      <span className="flex items-center gap-2.5">
        <span aria-hidden="true" className="relative flex size-3 shrink-0 items-center justify-center">
          {state?.open && (
            <span className="absolute inline-flex size-3 animate-ping rounded-full bg-[#6ee7a0] opacity-60 motion-reduce:hidden" />
          )}
          <span
            className={cn(
              "relative inline-flex size-2.5 rounded-full",
              state === null
                ? "bg-muted-dark"
                : open
                  ? "bg-[#6ee7a0]"
                  : "bg-orange-soft",
            )}
          />
        </span>
        <span
          className={cn(
            "font-mono text-xs font-semibold uppercase tracking-[0.16em]",
            state === null ? "text-muted-dark" : open ? "text-[#8af0ae]" : "text-orange-soft",
          )}
        >
          {state === null ? "Checking hours" : state.label}
        </span>
      </span>
      <span className="text-sm leading-snug text-[#d9d4c9] md:text-[15px]">
        {state === null ? "Mon–Fri · 9:00 AM – 6:00 PM" : state.detail}
      </span>
    </div>
  );
}
