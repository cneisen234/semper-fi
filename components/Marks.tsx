import { useId } from "react";
import { hexPoints, stars, type Star } from "@/lib/brush-star";

/** The middle of the patch, on its own grid of 240. */
const MIDDLE = 120;

/** An id for a drawing's own gradients: React's has signs in it that a `url(#…)` can't hold. */
const useDrawingId = () => useId().replace(/[^a-zA-Z0-9_-]/g, "");

/** The Brush Star on its own, in the color of the words around it. */
export function BrushStar({ star = stars.bullet, className }: { star?: Star; className: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true" focusable="false">
      <path d={star.wires} stroke="currentColor" strokeWidth={star.sw} strokeLinecap="round" fill="none" />
      <circle r={star.hub * 0.78} fill="currentColor" />
    </svg>
  );
}

/** The star inside the patch: white wire around the brush's threaded fitting, a hex with its hole. */
function PatchStar({ star, box }: { star: Star; box: number }) {
  return (
    <svg x={MIDDLE - box / 2} y={MIDDLE - box / 2} width={box} height={box} viewBox="-50 -50 100 100">
      <path d={star.wires} stroke="var(--paper)" strokeWidth={star.sw} strokeLinecap="round" fill="none" />
      <polygon points={hexPoints(star.hub * 1.34)} fill="var(--lead)" />
      <polygon points={hexPoints(star.hub)} fill="var(--paper)" />
      <circle r={star.hub * 0.44} fill="var(--lead)" />
    </svg>
  );
}

/** The sewn edge of the big patch: short slanted stitches all the way round. */
const STITCHES = (() => {
  const count = 260;
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + 0.012;
    d += `M${(120 + 108.6 * Math.cos(a)).toFixed(2)} ${(120 + 108.6 * Math.sin(a)).toFixed(2)}L${(120 + 117.2 * Math.cos(a + 0.03)).toFixed(2)} ${(120 + 117.2 * Math.sin(a + 0.03)).toFixed(2)}`;
  }
  return d;
})();

/** The logo. Small, it has no words or stitches, a thick ring and a bold star. With a `title` screen readers name it. */
export function Patch({ size, className, title }: { size: "lg" | "sm"; className: string; title?: string }) {
  const id = useDrawingId();
  const c = MIDDLE;
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
  if (size === "sm") {
    return (
      <svg viewBox="0 0 240 240" className={className} {...a11y}>
        <circle cx={c} cy={c} r={118} fill="var(--patch-edge)" />
        <circle cx={c} cy={c} r={104} fill="var(--lead)" />
        <circle cx={c} cy={c} r={94} fill="none" stroke="var(--pop)" strokeWidth={7} />
        <PatchStar star={stars.patchSmall} box={162} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 240" className={className} {...a11y}>
      <circle cx={c} cy={c} r={118} fill="var(--patch-edge)" />
      <path d={STITCHES} stroke="var(--patch-stitch)" strokeWidth={1.5} strokeLinecap="round" />
      <circle cx={c} cy={c} r={107.5} fill="var(--lead)" />
      <circle cx={c} cy={c} r={101} fill="none" stroke="var(--pop)" strokeWidth={2} />
      <defs>
        <path id={`${id}-top`} d={`M ${c - 79} ${c} A 79 79 0 0 1 ${c + 79} ${c}`} />
        <path id={`${id}-bot`} d={`M ${c - 93} ${c} A 93 93 0 0 0 ${c + 93} ${c}`} />
      </defs>
      <text fill="var(--paper)" className="patch-top" textAnchor="middle">
        <textPath href={`#${id}-top`} startOffset="50%">
          SEMPER FI
        </textPath>
      </text>
      <text fill="var(--paper)" fillOpacity={0.86} className="patch-bottom" textAnchor="middle">
        <textPath href={`#${id}-bot`} startOffset="50%">
          CHIMNEY SERVICE
        </textPath>
      </text>
      <circle cx={c - 86} cy={c + 1} r={2.6} fill="var(--paper)" fillOpacity={0.7} />
      <circle cx={c + 86} cy={c + 1} r={2.6} fill="var(--paper)" fillOpacity={0.7} />
      <circle cx={c} cy={c} r={62} fill="none" stroke="var(--paper)" strokeOpacity={0.16} strokeWidth={1} />
      <PatchStar star={stars.patch} box={102} />
    </svg>
  );
}

/** The brick chimney. Its base always sits behind the ground. */
export function Chimney() {
  const rows = [40, 58, 76, 94, 112, 130, 148, 166, 184, 202];
  const beds = rows.map((y) => `M9 ${y}H87`).join("");
  let joints = "";
  let top = 21;
  [...rows, 210].forEach((y, i) => {
    const xs = i % 2 === 0 ? [35, 61] : [22, 48, 74];
    joints += xs.map((x) => `M${x} ${top}V${y}`).join("");
    top = y;
  });
  return (
    <svg viewBox="0 0 96 210" className="chimney" aria-hidden="true" focusable="false">
      <rect x="34" y="0" width="28" height="10" rx="1.5" fill="var(--stone)" />
      <rect x="9" y="21" width="78" height="189" fill="var(--brick)" />
      <g stroke="var(--paper)" strokeOpacity=".16" strokeWidth="1">
        <path d={beds} />
        <path d={joints} />
      </g>
      <rect x="66" y="21" width="21" height="189" fill="var(--ink)" fillOpacity=".16" />
      <rect x="9" y="21" width="78" height="5" fill="var(--ink)" fillOpacity=".22" />
      <rect x="2" y="9" width="92" height="13" rx="2" fill="var(--stone)" />
    </svg>
  );
}

/** The smoke over a chimney. */
export function Smoke() {
  const id = useDrawingId();
  return (
    <svg viewBox="0 0 120 150" preserveAspectRatio="none" className="smoke" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-up`} x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="var(--stone)" stopOpacity=".85" />
          <stop offset=".55" stopColor="var(--stone)" stopOpacity=".5" />
          <stop offset="1" stopColor="var(--stone)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M58 150 C 52 128, 70 116, 62 98 S 40 70, 58 52 S 92 30, 80 8" fill="none" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" stroke={`url(#${id}-up)`} />
      <path d="M64 146 C 66 128, 82 120, 78 104 S 66 84, 76 70" fill="none" strokeWidth="1.3" strokeLinecap="round" vectorEffect="non-scaling-stroke" stroke={`url(#${id}-up)`} opacity=".6" />
    </svg>
  );
}

/** A short line of smoke: the divider between sections. */
export function SmokeWisp({ className }: { className: string }) {
  const id = useDrawingId();
  return (
    <svg viewBox="0 0 180 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-both`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--stone)" stopOpacity="0" />
          <stop offset=".3" stopColor="var(--stone)" stopOpacity=".8" />
          <stop offset=".7" stopColor="var(--stone)" stopOpacity=".8" />
          <stop offset="1" stopColor="var(--stone)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M6 26 C 30 30, 44 12, 70 16 S 112 32, 138 20 S 166 8, 176 12" fill="none" strokeWidth="1.6" strokeLinecap="round" stroke={`url(#${id}-both)`} />
    </svg>
  );
}

/** The scarlet line under the words the home page opens with: once per page, never more. */
export function ScarletWisp() {
  const id = useDrawingId();
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="wisp" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-r`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--pop)" />
          <stop offset=".72" stopColor="var(--pop)" stopOpacity=".9" />
          <stop offset="1" stopColor="var(--pop)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M3 15 C 30 21, 46 6, 78 10 S 132 22, 170 13 S 236 3, 297 11" fill="none" strokeWidth="3.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" stroke={`url(#${id}-r)`} />
    </svg>
  );
}
