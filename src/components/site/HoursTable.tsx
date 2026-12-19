"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { getStJohnsParts } from "@/lib/hours";
import { HOURS } from "@/lib/site";

/**
 * "Hours Ledger": today's row is computed in America/St_Johns and marked with a
 * dark rounded fill, bold type and a visible "Today" tag (never colour alone).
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
    <div className="card-metal px-5 py-6 text-[#1a1a1a] md:px-8 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#6b6b6b]/25 pb-4">
        <h3 className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-[#1a1a1a] md:text-[1.7rem]">
          Shop hours
        </h3>
        <p className="label-mono text-[#6b6b6b]">Newfoundland time</p>
      </div>

      <table className="mt-3 w-full border-collapse text-left">
        <caption className="sr-only">
          RT Auto Solutions shop hours in Newfoundland time. Monday to Friday, 9:00 AM to 6:00
          PM. Closed Saturday and Sunday.
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="label-mono border-b border-[#6b6b6b]/20 py-3 pl-1 text-left text-[#6b6b6b]"
            >
              Day
            </th>
            <th
              scope="col"
              className="label-mono border-b border-[#6b6b6b]/20 py-3 pr-1 text-right text-[#6b6b6b]"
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
                className={cn("border-b border-[#6b6b6b]/15 last:border-b-0", isToday && "text-white")}
              >
                <th scope="row" className="py-1.5 pl-1 text-left align-middle">
                  <span
                    className={cn(
                      "flex flex-wrap items-center gap-2.5 rounded-[4px] py-2 pl-3 pr-2",
                      isToday && "bg-[#1a1a1a]",
                    )}
                  >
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
                        className="h-auto rounded-[4px] border-white/80 bg-transparent px-2 py-1 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-white"
                      >
                        Today
                      </Badge>
                    )}
                  </span>
                </th>
                <td className="py-1.5 pr-1 text-right align-middle">
                  <span
                    className={cn(
                      "inline-block rounded-[4px] py-2 pl-2 pr-3 font-mono text-[13px] tracking-[0.02em] md:text-sm",
                      isToday && "bg-[#1a1a1a] font-semibold",
                      day.closed && !isToday ? "text-[#6b6b6b]" : "text-inherit",
                    )}
                  >
                    {day.hours}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="mt-5 border-t border-[#6b6b6b]/20 pt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-[#6b6b6b]">
        Walk-ins are welcome during shop hours. Hours follow Newfoundland time
        (America/St_Johns).
      </p>
    </div>
  );
}
