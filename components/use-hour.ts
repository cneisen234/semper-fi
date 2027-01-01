import { useSyncExternalStore } from "react";
import { HOUR } from "@/lib/dates";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, HOUR);
  return () => window.clearInterval(id);
}
const currentHour = () => Math.floor(Date.now() / HOUR);
/** A page can be days old when it opens, so only the browser reads the clock. */
const noClockOnServer = () => null;

/** The date, to the hour. Until the browser has looked, there is none. */
export function useHour() {
  const hour = useSyncExternalStore(subscribe, currentHour, noClockOnServer);
  return hour === null ? null : new Date(hour * HOUR);
}
