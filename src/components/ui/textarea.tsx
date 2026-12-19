import * as React from "react";
import { cn } from "cn";

/** Textarea restyled for the RT form system: 6px corners, hairline-strong border. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-32 w-full rounded-[6px] border border-[#6f7479] bg-white px-3.5 py-3 text-[16px] leading-relaxed text-[#141414] outline-none transition-colors placeholder:text-[#6f7479] focus-visible:border-[#141414] focus-visible:ring-2 focus-visible:ring-[#141414]/25 aria-invalid:border-[#141414] aria-invalid:ring-2 aria-invalid:ring-[#141414]/30 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
