"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getStJohnsParts } from "@/lib/hours";
import { HOURS } from "@/lib/site";

/**
 * Shop hours table. Today's row is computed in America/St_Johns and marked
 * with an ink fill, bold type and a visible "Today" tag (never colour alone).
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
    <div className="card px-5 py-6 text-[#141414] md:px-7 md:py-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#c9cdd2] pb-3">
        <h3 className="display-mid text-[26px]">Shop hours</h3>
        <p className="text-[14px] text-[#55585c]">Newfoundland time</p>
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
              className="border-b border-[#c9cdd2] py-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#55585c]"
            >
              Day
            </th>
            <th
              scope="col"
              className="border-b border-[#c9cdd2] py-2 text-right text-[13px] font-semibold uppercase tracking-[0.06em] text-[#55585c]"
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
                  "border-b border-[#c9cdd2]/60 last:border-b-0",
                  isToday && "bg-[#141414] text-white",
                )}
              >
                <th scope="row" className="py-0 pl-3 text-left align-middle font-normal">
                  <span className="flex flex-wrap items-center gap-2.5 py-2.5">
                    <span className="text-[16px] font-semibold">{day.name}</span>
                    {isToday && (
                      <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f7f7f5]">
                        Today
                      </span>
                    )}
                  </span>
                </th>
                <td className="py-0 pr-3 text-right align-middle">
                  <span
                    className={cn(
                      "inline-block py-2.5 text-[15px]",
                      isToday && "font-semibold",
                      day.closed && !isToday && "text-[#55585c]",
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

      <p className="mt-4 border-t border-[#c9cdd2] pt-3 text-[14px] leading-relaxed text-[#55585c]">
        Walk-ins are welcome during shop hours. Hours follow Newfoundland time.
      </p>
    </div>
  );
}
