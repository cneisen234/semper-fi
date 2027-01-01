"use client";

import Image from "next/image";
import { seasonAt, SEASONS, type Season } from "@/lib/seasons";
import { sf } from "@/lib/semper-fi";
import { Button, TextLink } from "./Button";
import { ScarletWisp } from "./Marks";
import Title from "./Title";
import { useHour } from "./use-hour";

/**
 * The top of Home: a cabin cut open, in the season it is now in Hillman. The season decides what's lit in it.
 * Nobody picks it. `first`: the season when the page was made.
 */
export default function SeasonHero({ first }: { first: Season["id"] }) {
  const now = useHour();
  const season = now ? seasonAt(now) : (SEASONS.find((s) => s.id === first) ?? SEASONS[0]);

  return (
    <section className="year">
      <div className="wrap year-words">
        <p className="label">Chimney sweep in {sf.town}</p>
        <Title as="h1" look="home">
          An old trade,{" "}
          <em>
            done right.
            <ScarletWisp />
          </em>
        </Title>
        <p className="year-says">{season.says}</p>
        <p className="mt-1.5">
          <TextLink look="more" href={season.link.href}>
            {season.link.label}
          </TextLink>
        </p>
        <div className="mt-7 flex flex-wrap gap-3.5">
          <Button href={sf.phoneHref}>Call {sf.phone}</Button>
          <Button href="/services" look="line">
            Services
          </Button>
        </div>
        <p className="caption mt-6">
          <b className="font-bold text-ink">{sf.owner}</b> · {sf.ownerTitle}
        </p>
      </div>
      <div className="year-scene">
        <Image src={`/drawn/cabin-${season.id}.webp`} alt={season.alt} fill sizes="(min-width: 900px) 100vw, 200vw" loading="eager" fetchPriority="high" />
      </div>
    </section>
  );
}
