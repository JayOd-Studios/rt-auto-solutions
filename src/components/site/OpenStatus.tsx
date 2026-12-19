"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getOpenState, type OpenState } from "@/lib/hours";

/**
 * Live open/closed state in America/St_Johns from the real hours
 * (Mon–Fri, 9:00 AM – 6:00 PM), refreshed every 30 seconds. The text always
 * says open or closed, so the dot is never the only signal.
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
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-2.5 rounded-full",
            state === null ? "bg-[#c9cdd2]" : open ? "bg-white" : "border-2 border-[#c9cdd2]",
          )}
        />
        <span className="text-[15px] font-semibold text-white">
          {state === null ? "Checking hours" : state.label}
        </span>
      </span>
      <span className="text-[15px] leading-snug text-[#c9cdd2]">
        {state === null ? "Mon–Fri · 9:00 AM – 6:00 PM" : state.detail}
      </span>
    </div>
  );
}
