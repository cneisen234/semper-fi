// Every date on the site, always by the clock in Hillman.

const TIME_ZONE = "America/Detroit";

const SECOND = 1000;
export const HOUR = 60 * 60 * SECOND;

const written = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, ...options });
  return (date: Date) => format.format(date);
};

export const yearLabel = written({ year: "numeric" });
const monthLabel = written({ month: "long" });
const monthNumber = written({ month: "numeric" });

/** 1 is January. */
export const monthAt = (date: Date) => ({ number: Number(monthNumber(date)), name: monthLabel(date) });
