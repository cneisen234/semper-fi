// Every date on the site, always by the clock in Hillman.

const TIME_ZONE = "America/Detroit";

const SECOND = 1000;
export const HOUR = 60 * 60 * SECOND;

const written = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, ...options });
  return (date: Date) => format.format(date);
};

export const yearLabel = written({ year: "numeric" });
const monthNumber = written({ month: "numeric" });
const dayNumber = written({ day: "numeric" });
const shortMonth = written({ month: "short" });

/** Jan to Dec. */
export const shortMonths = Array.from({ length: 12 }, (_, i) => shortMonth(new Date(Date.UTC(2027, i, 15))));

/** 1 is January. */
export const monthAt = (date: Date) => Number(monthNumber(date));

/** How far into the year it is, from 0 to 1. Every month counts the same. */
export const dayOfYearShare = (date: Date) => (monthAt(date) - 1 + (Number(dayNumber(date)) - 1) / 31) / 12;
