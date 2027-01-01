"use client";

import { useState } from "react";
import Image from "next/image";
import { services } from "@/lib/semper-fi";
import { TextLink } from "./Button";
import StoveDoor from "./StoveDoor";
import Title from "./Title";

/** The top of Services: the cabin at night. Opening a stove door lights that service's part of the house. */
export default function NightCabin() {
  const [open, setOpen] = useState<(typeof services)[number]>(services[0]);
  return (
    <section className="night on-navy">
      <div className="night-scene" role="img" aria-label="A cabin cut open at night, with a fieldstone chimney, a chimney pipe going up through the attic, and a wood stove.">
        <Image src="/drawn/cabin-night.webp" alt="" fill sizes="(min-width: 900px) 100vw, 190vw" loading="eager" fetchPriority="high" />
        {services.map((s) => (
          <Image key={s.key} src={`/drawn/light-${s.key}.webp`} alt="" fill sizes="(min-width: 900px) 100vw, 190vw" className="night-light" data-on={s === open} />
        ))}
      </div>
      <div className="wrap night-words">
        <Title as="h1" look="page">
          Services
        </Title>
        <ul className="stove-row">
          {services.map((s) => (
            <li key={s.key}>
              <StoveDoor service={s} isOpen={s === open} onOpen={() => setOpen(s)} />
            </li>
          ))}
        </ul>
        {/* All three stand in the same place, so nothing under them moves. */}
        <div className="night-says" aria-live="polite">
          {services.map((s) => (
            <p key={s.key} className={s === open ? "" : "invisible"}>
              {s.says}{" "}
              <TextLink look="onNavy" href={`#${s.key}`}>
                {s.more}
              </TextLink>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
