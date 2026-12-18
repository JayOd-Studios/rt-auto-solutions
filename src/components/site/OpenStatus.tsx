"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getOpenState, type OpenState } from "@/lib/hours";

/**
 * "Hours Pulse": live open/closed pill. State is computed in America/St_Johns from
 * the real hours (Mon–Fri, 9:00–18:00) and refreshed every 30 seconds. Text always
 * says open or closed, so colour is never the only signal. Blue means open, muted
 * white means closed.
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
            <span className="absolute inline-flex size-3 animate-ping rounded-full bg-accent-on-dark opacity-50 motion-reduce:hidden" />
          )}
          <span
            className={cn(
              "relative inline-flex size-2.5 rounded-full",
              state === null ? "bg-muted-dark" : open ? "bg-accent-on-dark" : "bg-white/55",
            )}
          />
        </span>
        <span
          className={cn(
            "font-mono text-xs font-semibold uppercase tracking-[0.16em]",
            state === null ? "text-muted-dark" : open ? "text-accent-on-dark" : "text-white",
          )}
        >
          {state === null ? "Checking hours" : state.label}
        </span>
      </span>
      <span className="text-sm leading-snug text-white/80 md:text-[15px]">
        {state === null ? "Mon–Fri · 9:00 AM – 6:00 PM" : state.detail}
      </span>
    </div>
  );
}
