import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ScarletWisp, SmokeWisp } from "@/components/Marks";
import NavyField from "@/components/NavyField";
import Photo from "@/components/Photo";
import SeasonCard from "@/components/SeasonCard";
import Title, { Intro, StarTitle } from "@/components/Title";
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

export default function Home() {
  return (
    <>
      <section className="relative">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 pb-[340px] pt-12 min-[900px]:grid-cols-[1.08fr_.92fr] min-[900px]:gap-[72px] min-[900px]:pb-[220px] min-[900px]:pt-[92px]">
          <div>
            <p className="label">{sf.town}</p>
            <Title as="h1" look="home">
              I sweep chimneys and{" "}
              <em>
                do inspections.
                <ScarletWisp />
              </em>
            </Title>
            <Intro>
              {sf.certified} {sf.installs}
            </Intro>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Button href={sf.phoneHref}>Call {sf.phone}</Button>
              <Button href="/services" look="line">
                See the work
              </Button>
            </div>
            <p className="caption mt-[30px]">
              <b className="font-bold text-ink">{sf.owner}</b> · {sf.ownerTitle}
            </p>
          </div>

          <div className="relative ml-auto mr-3 mt-2 w-[min(340px,calc(100%-40px))] sm:mx-auto sm:w-[420px] min-[900px]:mr-0 min-[900px]:w-full">
            <Photo
              src="/photos/stone-chimney-lake.webp"
              alt="A fieldstone chimney with a stainless cap on a shingle roof, with pines and a lake behind."
              sizes="(min-width: 900px) 460px, 340px"
              first
              lower
              className="rotate-[1.4deg]"
            />
            <SeasonCard />
          </div>
        </div>
      </section>

      <NavyField room="links">
        <p className="label">What I do</p>
        <Title as="h2" look="field">
          Sweeping, inspections and hearth installs.
        </Title>
        <ul className="stripe-top mb-12 grid grid-cols-1 min-[900px]:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.key}
              className={`border-b border-on-lead/15 py-6 min-[900px]:border-b-0 min-[900px]:pb-2 min-[900px]:pt-[30px] ${i > 0 ? "min-[900px]:border-l min-[900px]:pl-[30px]" : ""} min-[900px]:pr-[30px]`}
            >
              <StarTitle as="span" look="service" field>
                {s.name}
              </StarTitle>
            </li>
          ))}
        </ul>
        <Button href="/services" look="light">
          See services
        </Button>
      </NavyField>

      <section className="wrap pb-6 pt-[72px] min-[900px]:pt-[104px]">
        <SmokeWisp className="mx-auto mb-14 h-10 w-[180px] min-[900px]:mb-16" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title as="h2" look="section">
            From the job
          </Title>
          <Button href="/services" look="line">
            See the work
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
    </>
  );
}
