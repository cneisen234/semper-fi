import type { Metadata } from "next";
import { Button } from "@/components/Button";
import NavyField from "@/components/NavyField";
import Photo from "@/components/Photo";
import SeasonHero from "@/components/SeasonHero";
import StoveDial from "@/components/StoveDial";
import StoveDoor from "@/components/StoveDoor";
import Title from "@/components/Title";
import { seasonAt } from "@/lib/seasons";
import { services, sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: { absolute: `${sf.shortName} | Chimney Sweep in ${sf.town}` },
  description: "Patrick Harder sweeps chimneys, does inspections and helps home owners with hearth appliance installs, from Hillman, Michigan. Certified through the Chimney Safety Institute of America.",
};

const jobs = [
  { src: "/photos/wood-stove-cabin.webp", alt: "A wood stove with black stove pipe running up through a knotty pine ceiling, between two plaid curtains.", caption: "Wood stove", tilt: "-rotate-[1.2deg]" },
  { src: "/photos/chimney-pipe-roof-trees.webp", alt: "A stainless chimney pipe and cap on a shingle roof, with bare trees behind.", caption: "Chimney pipe and cap", tilt: "rotate-[1deg]" },
  { src: "/photos/pellet-stove-lit.webp", alt: "A lit pellet stove in the corner of a knotty pine room.", caption: "Pellet stove", tilt: "-rotate-[.6deg]" },
];

/** Kept with the page: Next won't build a page ahead of time that reads the clock by itself. */
async function thisSeason() {
  "use cache";
  return seasonAt(new Date()).id;
}

export default async function Home() {
  return (
    <>
      <SeasonHero first={await thisSeason()} />

      <NavyField>
        <Title as="h2" look="section">
          What I do
        </Title>
        <ul className="stove-row stove-row-wide">
          {services.map((s) => (
            <li key={s.key}>
              <StoveDoor service={s} href={`/services#${s.key}`} />
            </li>
          ))}
        </ul>
      </NavyField>

      <section className="wrap pt-[72px] min-[900px]:pt-[104px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title as="h2" look="section">
            Stoves and chimneys
          </Title>
          <Button href="/services#photos" look="line">
            More photos
          </Button>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 min-[900px]:mt-12 min-[900px]:grid-cols-3 min-[900px]:gap-8">
          {jobs.map((j, i) => (
            <li key={j.src} className={`${i === 0 ? "col-span-2 min-[900px]:col-span-1" : ""} ${i === 1 ? "min-[900px]:mt-12" : ""}`}>
              <Photo src={j.src} alt={j.alt} shape={i === 0 ? "wideOnPhone" : "tall"} sizes="(min-width: 900px) 360px, (min-width: 600px) 50vw, 90vw" className={j.tilt} />
              <p className="caption mt-4">{j.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-24 min-[900px]:pt-32">
        <StoveDial />
      </section>
    </>
  );
}
