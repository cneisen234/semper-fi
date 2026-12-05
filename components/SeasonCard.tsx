"use client";

import { useSyncExternalStore } from "react";
import { BrushStar } from "@/components/Marks";

// The season card: in place of an open sign (he isn't a storefront), it says
// what time of year it is for a chimney, by the date in Hillman (Michigan time,
// never the visitor's). DEMO: the wording is a stand-in for Patrick's own.
const ZONE = "America/Detroit";

function seasonText(month: number) {
  if (month >= 9 && month <= 11) return "Sweep season. Book before the first fire."; // DEMO
  if (month === 12 || month <= 2) return "Burning season. Call for a sweep or an inspection."; // DEMO
  if (month <= 5) return "Spring is a good time for an inspection."; // DEMO
  return "Summer is the easy time to get on the schedule."; // DEMO
}

// Pages are prerendered, so the clock is only read in the browser. The server
// snapshot is null: the card stays hidden until the browser knows the month,
// then checks again every hour.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 3_600_000);
  return () => window.clearInterval(id);
}
const currentHour = () => Math.floor(Date.now() / 3_600_000);
const noClockOnServer = () => null;

export default function SeasonCard() {
  const hour = useSyncExternalStore(subscribe, currentHour, noClockOnServer);
  const now = hour === null ? null : new Date(hour * 3_600_000);
  const month = now ? Number(new Intl.DateTimeFormat("en-US", { timeZone: ZONE, month: "numeric" }).format(now)) : null;
  const monthName = now ? new Intl.DateTimeFormat("en-US", { timeZone: ZONE, month: "long" }).format(now) : "";

  return (
    <div className="season" style={{ opacity: month ? 1 : 0 }} aria-hidden={month ? undefined : true}>
      <div className="flex items-center gap-2">
        <BrushStar className="h-4 w-4 text-lead" />
        <span className="label">{monthName}</span>
      </div>
      <p>{month ? seasonText(month) : ""}</p>
    </div>
  );
}
