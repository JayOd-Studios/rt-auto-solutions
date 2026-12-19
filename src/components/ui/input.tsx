import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

/** Base UI input restyled for the RT form system: 6px corners, hairline-strong border. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full min-w-0 rounded-[6px] border border-[#6f7479] bg-white px-3.5 py-2 text-[16px] text-[#141414] outline-none transition-colors placeholder:text-[#6f7479] focus-visible:border-[#141414] focus-visible:ring-2 focus-visible:ring-[#141414]/25 aria-invalid:border-[#141414] aria-invalid:ring-2 aria-invalid:ring-[#141414]/30 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
