"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { getStJohnsParts } from "@/lib/hours";
import { HOURS } from "@/lib/site";

/**
 * "Hours Ledger": today's row is computed in America/St_Johns and marked with an
 * accent fill, bold type and a visible "Today" tag (never colour alone).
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
    <div className="border border-ink/15 border-t-4 border-t-accent bg-white px-5 py-6 text-ink md:px-8 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/15 pb-4">
        <h3 className="font-display text-2xl uppercase leading-none tracking-wide text-heading md:text-3xl">
          Shop hours
        </h3>
        <p className="label-mono text-muted-light">Newfoundland time</p>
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
              className="label-mono border-b border-ink/12 py-3 text-left text-muted-light"
            >
              Day
            </th>
            <th
              scope="col"
              className="label-mono border-b border-ink/12 py-3 text-right text-muted-light"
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
                  "border-b border-ink/10 last:border-b-0",
                  isToday && "-mx-2 bg-accent text-white",
                )}
              >
                <th scope="row" className="py-3.5 pl-2 text-left align-middle md:pl-3">
                  <span className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={cn(
                        "font-display text-xl uppercase leading-none tracking-wide md:text-2xl",
                        day.closed && !isToday ? "text-muted-light" : "text-inherit",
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
                    day.closed && !isToday ? "text-muted-light" : "text-inherit",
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

      <p className="mt-5 border-t border-ink/12 pt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-muted-light">
        Walk-ins are welcome during shop hours. Hours follow Newfoundland time
        (America/St_Johns).
      </p>
    </div>
  );
}
