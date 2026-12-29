// The Brush Star: a chimney brush seen end-on, its wires tracing five points. Drawn from -50 to 50.

/** Chance that comes out the same every time: the wire looks made by hand, and never changes. */
function seeded(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type StarOptions = {
  n: number; // how many wires
  sw: number; // wire thickness
  hub: number; // size of the core
  inner: number; // how deep the valleys between points go (share of the radius)
  seed: number;
  p?: number; // soft points: how narrow the points are
  sharp?: boolean; // straight star edges: reads as a star at small sizes
  rag?: number; // how uneven the wire tips are
};

export type Star = { wires: string; sw: number; hub: number };

function brushStar({ n, sw, hub, inner, seed, p = 1.55, sharp = false, rag = 0.1 }: StarOptions): Star {
  const r = seeded(seed);
  const R = 48;
  const rIn = R * inner;
  const top = -Math.PI / 2;
  const A = Math.PI / 5;
  let d = "";
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2 + (r() - 0.5) * ((Math.PI * 2) / n) * 1.1;
    let len: number;
    if (sharp) {
      let ph = (((th - top) % (2 * A)) + 2 * A) % (2 * A);
      if (ph > A) ph = 2 * A - ph;
      len = (R * rIn * Math.sin(A)) / (R * Math.sin(ph) + rIn * Math.sin(A - ph));
    } else {
      len = rIn + (R - rIn) * Math.pow(Math.abs(Math.cos((5 * (th - top)) / 2)), p);
    }
    len *= 1 - rag + r() * rag;
    const r0 = hub * (0.95 + r() * 0.35);
    const bend = (r() - 0.5) * 0.05;
    d += `M${(r0 * Math.cos(th)).toFixed(2)} ${(r0 * Math.sin(th)).toFixed(2)}L${(len * Math.cos(th + bend)).toFixed(2)} ${(len * Math.sin(th + bend)).toFixed(2)}`;
  }
  return { wires: d, sw, hub };
}

/** A hexagon with its flat sides left and right. */
export function hexPoints(k: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 6 + (i * Math.PI) / 3;
    return `${(k * Math.cos(a)).toFixed(2)},${(k * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

export const stars = {
  /** The small mark: before a title, under the current page. */
  bullet: brushStar({ n: 34, sw: 5.2, hub: 9, inner: 0.44, p: 1.6, seed: 3 }),
  /** The large one in the navy field. */
  field: brushStar({ n: 260, sw: 0.7, hub: 6, inner: 0.5, p: 1.5, seed: 7 }),
  patch: brushStar({ n: 96, sw: 1.25, hub: 8.6, inner: 0.5, p: 1.55, seed: 5, rag: 0.2 }),
  patchSmall: brushStar({ n: 170, sw: 2.4, hub: 10, inner: 0.46, seed: 3, rag: 0.1, sharp: true }),
} as const;
