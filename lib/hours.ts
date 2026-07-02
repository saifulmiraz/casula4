import type { DayHours, OpenStatus } from "@/types";

/** Opening hours in display order (Monday first). */
export const HOURS: DayHours[] = [
  { day: 1, label: "Monday", display: "7:00am – 7:00pm", openMins: 420, closeMins: 1140 },
  { day: 2, label: "Tuesday", display: "7:00am – 7:00pm", openMins: 420, closeMins: 1140 },
  { day: 3, label: "Wednesday", display: "7:00am – 7:00pm", openMins: 420, closeMins: 1140 },
  { day: 4, label: "Thursday", display: "7:00am – 7:00pm", openMins: 420, closeMins: 1140 },
  { day: 5, label: "Friday", display: "7:00am – 7:00pm", openMins: 420, closeMins: 1140 },
  { day: 6, label: "Saturday", display: "7:00am – 6:00pm", openMins: 420, closeMins: 1080 },
  { day: 0, label: "Sunday", display: "8:00am – 5:00pm", openMins: 480, closeMins: 1020 },
];

/** Short summary line used in footer / metadata. */
export const HOURS_SUMMARY =
  "Mon–Fri 7am–7pm · Sat 7am–6pm · Sun 8am–5pm";

/** Compute whether the store is currently open for a given Date. */
export function getOpenStatus(now: Date): OpenStatus {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const todays = HOURS.find((h) => h.day === day);
  const isOpen = !!todays && mins >= todays.openMins && mins < todays.closeMins;
  return { isOpen, today: day };
}

/** Schema.org openingHoursSpecification (grouped by identical hours). */
export function getOpeningHoursSpecification() {
  return [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "17:00",
    },
  ];
}
