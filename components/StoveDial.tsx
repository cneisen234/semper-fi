"use client";

import { dayOfYearShare, shortMonths } from "@/lib/dates";
import { MONTHS_EACH, type Season, seasonAt, SEASONS } from "@/lib/seasons";
import Title from "./Title";
import { useHour } from "./use-hour";

const MIDDLE = 150;
const MONTHS = shortMonths.length;
const TICKS_A_MONTH = 4;
const COLORS: Record<Season["id"], string> = { winter: "var(--lead)", spring: "var(--dial-spring)", summer: "var(--dial-summer)", fall: "var(--pop)" };
/** Winter starts a month before the year does. */
const FIRST_SEASON = -1;

const at = (share: number, radius: number) => {
  const turn = share * 2 * Math.PI;
  return `${(MIDDLE + radius * Math.sin(turn)).toFixed(2)} ${(MIDDLE - radius * Math.cos(turn)).toFixed(2)}`;
};

const ticks = (isMonth: boolean) =>
  Array.from({ length: MONTHS * TICKS_A_MONTH }, (_, i) => i)
    .filter((i) => (i % TICKS_A_MONTH === 0) === isMonth)
    .map((i) => `M${at(i / (MONTHS * TICKS_A_MONTH), 112)}L${at(i / (MONTHS * TICKS_A_MONTH), isMonth ? 99 : 105)}`)
    .join("");

/** The thermometer that sits on a stove pipe, with his year on it in place of degrees. The needle points at today, and the season it's in is the one marked. */
export default function StoveDial() {
  const now = useHour();
  const season = now && seasonAt(now);
  return (
    <div className="dial-row">
      <div className="dial-pipe" aria-hidden="true">
        <svg viewBox="0 0 300 300" className="dial">
          <defs>
            <linearGradient id="dial-rim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--steel-light)" />
              <stop offset=".35" stopColor="var(--steel)" />
              <stop offset=".6" stopColor="var(--steel-light)" />
              <stop offset="1" stopColor="var(--steel-dark)" />
            </linearGradient>
          </defs>
          <circle cx={MIDDLE} cy={MIDDLE} r={140} fill="url(#dial-rim)" />
          <circle cx={MIDDLE} cy={MIDDLE} r={122} fill="var(--iron)" />
          <circle cx={MIDDLE} cy={MIDDLE} r={118} fill="var(--paper)" />
          <path d={ticks(false)} stroke="var(--ink)" />
          <path d={ticks(true)} stroke="var(--ink)" strokeWidth={2.4} />
          {SEASONS.map((s, i) => {
            const from = (FIRST_SEASON + i * MONTHS_EACH) / MONTHS + 0.005;
            return <path key={s.id} d={`M${at(from, 66)}A66 66 0 0 1 ${at(from + 1 / SEASONS.length - 0.01, 66)}`} stroke={COLORS[s.id]} fill="none" strokeWidth={9} />;
          })}
          {shortMonths.map((name, i) => (
            <text key={name} transform={`translate(${at((i + 0.5) / MONTHS, 87)})`} textAnchor="middle" dy="0.36em" className="dial-month">
              {name}
            </text>
          ))}
          {now && <path d={`M${MIDDLE - 3} 170L${MIDDLE - 1} 52h2L${MIDDLE + 3} 170Z`} transform={`rotate(${dayOfYearShare(now) * 360} ${MIDDLE} ${MIDDLE})`} fill="var(--pop)" />}
          <circle cx={MIDDLE} cy={MIDDLE} r={9} fill="url(#dial-rim)" stroke="var(--iron)" />
        </svg>
      </div>
      <div>
        <Title as="h2" look="section">
          When to call
        </Title>
        <ul className="dial-seasons">
          {SEASONS.map((s) => (
            <li key={s.id} aria-current={s === season ? "true" : undefined}>
              <span className="dial-color" style={{ background: COLORS[s.id] }} aria-hidden="true" />
              <span className="cast">{s.name}</span>
              <span>{s.says}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
