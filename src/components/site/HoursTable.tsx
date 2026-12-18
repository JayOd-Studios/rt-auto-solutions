"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { getStJohnsParts } from "@/lib/hours";
import { HOURS } from "@/lib/site";

/**
 * "Hours Ledger": today's row is computed in America/St_Johns and marked with a
 * dark fill, bold type and a visible "Today" tag (never colour alone).
 */
export default function HoursTable() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setToday(getStJohnsParts().dayIndex);
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="border border-[#6b6b6b]/35 border-t-4 border-t-[#1a1a1a] bg-white px-5 py-6 text-[#1a1a1a] md:px-8 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#6b6b6b]/30 pb-4">
        <h3 className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-[#1a1a1a] md:text-[1.7rem]">
          Shop hours
        </h3>
        <p className="label-mono text-[#6b6b6b]">Newfoundland time</p>
      </div>

      <table className="mt-2 w-full border-collapse text-left">
        <caption className="sr-only">
          RT Auto Solutions shop hours in Newfoundland time. Monday to Friday, 9:00 AM to 6:00
          PM. Closed Saturday and Sunday.
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="label-mono border-b border-[#6b6b6b]/25 py-3 text-left text-[#6b6b6b]"
            >
              Day
            </th>
            <th
              scope="col"
              className="label-mono border-b border-[#6b6b6b]/25 py-3 text-right text-[#6b6b6b]"
            >
              Hours
            </th>
          </tr>
        </thead>
        <tbody>
          {HOURS.map((day) => {
            const isToday = today === day.dayIndex;
            return (
              <tr
                key={day.name}
                data-hours-row={day.short}
                data-today={isToday ? "true" : undefined}
                className={cn(
                  "border-b border-[#6b6b6b]/20 last:border-b-0",
                  isToday && "-mx-2 bg-[#1a1a1a] text-white",
                )}
              >
                <th scope="row" className="py-3.5 pl-2 text-left align-middle md:pl-3">
                  <span className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={cn(
                        "font-display text-lg font-semibold leading-none tracking-[-0.01em] md:text-xl",
                        day.closed && !isToday ? "text-[#6b6b6b]" : "text-inherit",
                      )}
                    >
                      {day.name}
                    </span>
                    {isToday && (
                      <Badge
                        variant="outline"
                        className="h-auto rounded-none border-white/80 bg-transparent px-1.5 py-1 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-white"
                      >
                        Today
                      </Badge>
                    )}
                  </span>
                </th>
                <td
                  className={cn(
                    "py-3.5 pr-2 text-right align-middle font-mono text-[13px] tracking-[0.02em] md:pr-3 md:text-sm",
                    day.closed && !isToday ? "text-[#6b6b6b]" : "text-inherit",
                    isToday && "font-semibold",
                  )}
                >
                  {day.hours}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="mt-5 border-t border-[#6b6b6b]/25 pt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-[#6b6b6b]">
        Walk-ins are welcome during shop hours. Hours follow Newfoundland time
        (America/St_Johns).
      </p>
    </div>
  );
}
