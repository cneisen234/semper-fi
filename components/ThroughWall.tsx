"use client";

import { useState } from "react";
import Image from "next/image";
import ThingButton from "./ThingButton";

const SIDE_SIZES = "(min-width: 900px) 400px, 45vw";

const STOVES = [
  {
    name: "Wood stove",
    thing: "wood-stove",
    wall: { src: "/drawn/wall-wood.webp", alt: "A house wall cut open: black stovepipe stops inside the room, and a stainless chimney pipe with air space around it goes through the wall and turns up." },
    inside: { src: "/photos/through-wall-stove.webp", alt: "A small black wood stove on a tile hearth, its black stove pipe running into the wall." },
    outside: { src: "/photos/through-wall-side.webp", alt: "A stainless chimney pipe on a black steel stand running up the side of a house past the eaves." },
  },
  {
    name: "Pellet stove",
    thing: "pellet-stove",
    wall: { src: "/drawn/wall-pellet.webp", alt: "A house wall cut open: a narrow vent pipe from the back of the stove goes straight out through the wall, with air space around it, to a cap." },
    inside: { src: "/photos/pellet-vent-behind-stove.webp", alt: "A pellet stove's vent pipe running from the back of the stove into a slate tile wall." },
    outside: { src: "/photos/pellet-vent-red-wall.webp", alt: "A pellet vent pipe with a flat cap coming straight out of a red wall, through a metal wall plate." },
  },
];

/** His photos from both sides of the wall, and the wall between them cut open. */
export default function ThroughWall() {
  const [stove, setStove] = useState(STOVES[0]);
  const side = (name: string, { src, alt }: { src: string; alt: string }) => (
    <figure>
      <div className="through-photo">
        <Image src={src} alt={alt} fill sizes={SIDE_SIZES} className="object-cover" />
      </div>
      <figcaption className="caption mt-3">{name}</figcaption>
    </figure>
  );
  return (
    <>
      <ul className="things" data-set="wall">
        {STOVES.map((s) => (
          <li key={s.name}>
            <ThingButton kind="pick" name={s.name} thing={s.thing} lit={`${s.thing}-fire`} isOn={s === stove} onPress={() => setStove(s)} />
          </li>
        ))}
      </ul>
      <div className="through-row">
        {side("Inside", stove.inside)}
        <div className="through-wall">
          <Image src={stove.wall.src} alt={stove.wall.alt} fill sizes="(min-width: 900px) 340px, 92vw" className="object-cover" />
        </div>
        {side("Outside", stove.outside)}
      </div>
    </>
  );
}
