"use client";

import { type CSSProperties, useState } from "react";
import Image from "next/image";
import { parts } from "@/lib/chimney";

const PICTURE = "/drawn/chimney.webp";

/** A chimney cut open from the hearth to the cap. Press a part of it to see that part up close. */
export default function ChimneyParts() {
  const [near, setNear] = useState<(typeof parts)[number]>(parts[3]);
  return (
    <div className="parts">
      <div className="parts-picture">
        <Image src={PICTURE} alt="A fieldstone chimney cut in half, from the firebox up through the attic and the roof to the cap." fill sizes="(min-width: 900px) 430px, 280px" />
        {parts.map((p) => (
          <button key={p.key} type="button" className="part-pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label={p.name} aria-pressed={p === near} onClick={() => setNear(p)}>
            <span />
          </button>
        ))}
      </div>
      <div className="part-near">
        <div className="part-lens" style={{ "--near-x": near.x / 100, "--near-y": near.y / 100 } as CSSProperties} aria-hidden="true">
          <span>
            <Image src={PICTURE} alt="" fill sizes="1400px" />
          </span>
        </div>
        <div className="part-says" aria-live="polite">
          <p className="cast text-[22px] min-[900px]:text-[30px]">{near.name}</p>
          <p className="mt-2">{near.says}</p>
        </div>
      </div>
    </div>
  );
}
