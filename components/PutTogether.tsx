"use client";

import { useState } from "react";
import Image from "next/image";
import type { Part } from "@/lib/chimney";
import ThingButton from "./ThingButton";

const SIZES = "(min-width: 900px) 520px, 92vw";

type Props = {
  /** The drawings' first name: `stove` has stove-room, stove-fire, and stove-<part> and stove-part-<part> for each part. */
  set: "stove" | "insert";
  parts: Part[];
  alt: string;
};

/** The parts of an install, lying beside where they go. Press one and it's put in; press it again and it comes out. With all of them in, the fire is lit. */
export default function PutTogether({ set, parts, alt }: Props) {
  const [placed, setPlaced] = useState<Part[]>([]);
  const last = placed.at(-1);
  const press = (part: Part) => setPlaced((now) => (now.includes(part) ? now.filter((p) => p !== part) : [...now, part]));

  return (
    <div className="together">
      <div className="together-picture" data-set={set}>
        <Image src={`/drawn/${set}-room.webp`} alt={alt} fill sizes={SIZES} />
        {parts.map((p) => (
          <Image key={p.key} src={`/drawn/${set}-${p.key}.webp`} alt="" fill sizes={SIZES} className="together-part" data-on={placed.includes(p)} />
        ))}
        <Image src={`/drawn/${set}-fire.webp`} alt="" fill sizes={SIZES} className="together-fire" data-on={placed.length === parts.length} />
      </div>
      <div>
        <div className="together-says" aria-live="polite">
          <p className="cast text-[22px] min-[900px]:text-[28px]">{last ? last.name : "Press a part to put it in."}</p>
          {last && <p className="mt-2">{last.says}</p>}
        </div>
        <ul className="things" data-set={set}>
          {parts.map((p) => (
            <li key={p.key}>
              <ThingButton kind="place" name={p.name} thing={`${set}-part-${p.key}`} isOn={placed.includes(p)} onPress={() => press(p)} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
