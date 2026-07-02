"use client";

import { HOURS } from "@/lib/hours";
import { useOpenStatus } from "@/hooks/useOpenStatus";
import { cn } from "@/lib/utils";

export default function HoursTable() {
  const status = useOpenStatus();
  const today = status?.today;

  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {HOURS.map((row) => {
          const isToday = today === row.day;
          return (
            <tr key={row.day} className={cn(isToday && "bg-lime/10")}>
              <th
                scope="row"
                className={cn(
                  "border-b border-line py-3 pl-2 text-left font-semibold",
                  isToday ? "text-forest" : "text-ink-soft",
                )}
              >
                {row.label}
                {isToday && <span className="sr-only"> (today)</span>}
              </th>
              <td className={cn("border-b border-line py-3 pr-2 text-right font-bold", isToday && "text-forest")}>
                {row.display}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
