"use client";

import { useSyncExternalStore } from "react";
import { BrushStar } from "@/components/Marks";
import { HOUR, monthAt } from "@/lib/dates";

/** What time of year it is for a chimney. */
function seasonText(month: number) {
  if (month >= 9 && month <= 11) return "Sweep season. Book before the first fire.";
  if (month === 12 || month <= 2) return "Burning season. Call for a sweep or an inspection.";
  if (month <= 5) return "Spring is a good time for an inspection.";
  return "Summer is the easy time to get on the schedule.";
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, HOUR);
  return () => window.clearInterval(id);
}
const currentHour = () => Math.floor(Date.now() / HOUR);
/** Only the browser reads the clock: until then the card isn't shown. */
const noClockOnServer = () => null;

export default function SeasonCard() {
  const hour = useSyncExternalStore(subscribe, currentHour, noClockOnServer);
  const month = hour === null ? null : monthAt(new Date(hour * HOUR));

  return (
    <div className={`season ${month ? "" : "opacity-0"}`} aria-hidden={!month}>
      <div className="flex items-center gap-2">
        <BrushStar className="h-4 w-4 text-lead" />
        <span className="label">{month?.name}</span>
      </div>
      <p>{month && seasonText(month.number)}</p>
    </div>
  );
}
