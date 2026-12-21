import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GroundEdge from "@/components/GroundEdge";
import { BrushStar, ScarletWisp, SmokeWisp } from "@/components/Marks";
import SeasonCard from "@/components/SeasonCard";
import StarHeading from "@/components/StarHeading";
import { stars } from "@/lib/brush-star";
import { services, sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: { absolute: `${sf.shortName} | Chimney Sweep in ${sf.town}` },
  description: "Patrick Harder sweeps chimneys, does inspections and helps home owners with hearth appliance installs, from Hillman, Michigan. Certified through the Chimney Safety Institute of America.",
};

// Three jobs from his Facebook page, for the "From the job" row.
const jobs = [
  { src: "/photos/wood-stove-cabin.webp", alt: "A wood stove with black stove pipe running up through a knotty pine ceiling, between two plaid curtains.", caption: "Wood stove" },
  { src: "/photos/chimney-pipe-roof-trees.webp", alt: "A stainless chimney pipe and cap on a shingle roof, with bare trees behind.", caption: "Chimney pipe and cap" },
  { src: "/photos/pellet-stove-lit.webp", alt: "A lit pellet stove in the corner of a knotty pine room.", caption: "Pellet stove" },
] as const;

export default function Home() {
  return (
    <>
      {/* ---- Hero: what he does, in his words, and his work ---- */}
      <section className="relative">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 pb-[340px] pt-12 min-[900px]:grid-cols-[1.08fr_.92fr] min-[900px]:gap-[72px] min-[900px]:pb-[220px] min-[900px]:pt-[92px]">
          <div>
            <p className="label">{sf.town}</p>
            <h1 className="cast hero-title mb-7 mt-[18px] text-[clamp(30px,9.4vw,34px)] min-[900px]:text-[clamp(40px,5.2vw,68px)]">
              I sweep chimneys and{" "}
              <em>
                do inspections.
                <ScarletWisp className="wisp" />
              </em>
            </h1>
            <p className="max-w-[30em] text-[19px] leading-[1.6] text-stone">
              {sf.certified} {sf.installs}
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href={sf.phoneHref} className="btn">
                Call {sf.phone}
              </a>
              <Link href="/services" className="btn btn-line">
                See the work
              </Link>
            </div>
            <p className="cond mt-[30px] text-[15px] text-stone">
              <b className="font-bold text-ink">{sf.owner}</b> · {sf.ownerTitle}
            </p>
          </div>

          <div className="relative ml-auto mr-3 mt-2 w-[min(340px,calc(100%-40px))] sm:mx-auto sm:w-[420px] min-[900px]:mr-0 min-[900px]:w-full">
            <div className="frame rotate-[1.4deg]">
              <div className="photo aspect-[4/5]">
                <Image
                  src="/photos/stone-chimney-lake.webp"
                  alt="A fieldstone chimney with a stainless cap on a shingle roof, with pines and a lake behind."
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 900px) 460px, 340px"
                  className="object-cover object-[50%_60%]"
                />
              </div>
            </div>
            <SeasonCard />
          </div>
        </div>
      </section>

      {/* ---- The edge: the ground, the brick chimney and its smoke ---- */}
      <GroundEdge />

      {/* ---- The navy field: what he does ---- */}
      <section className="field on-navy">
        <BrushStar star={stars.field} className="big-star" />
        <div className="wrap relative pb-[150px] pt-10 min-[900px]:pb-[104px] min-[900px]:pt-14">
          <p className="label">What I do</p>
          <h2 className="cast mb-[52px] mt-4 max-w-[13em] text-[clamp(32px,3.8vw,50px)]">Sweeping, inspections and hearth installs.</h2>
          <ul className="stripe-top grid grid-cols-1 min-[900px]:grid-cols-3">
            {services.map((s, i) => (
              <li
                key={s.key}
                className={`border-b border-on-lead/15 py-6 min-[900px]:border-b-0 min-[900px]:pb-2 min-[900px]:pt-[30px] ${i > 0 ? "min-[900px]:border-l min-[900px]:pl-[30px]" : ""} min-[900px]:pr-[30px]`}
              >
                <StarHeading as="span" className="cast text-[24px]" starClassName="text-haze">
                  {s.name}
                </StarHeading>
              </li>
            ))}
          </ul>
          <Link href="/services" className="btn btn-light mt-12">
            See services
          </Link>
        </div>
      </section>

      {/* ---- From the job: his photos ---- */}
      <section className="wrap pb-6 pt-[72px] min-[900px]:pt-[104px]">
        <SmokeWisp className="mx-auto mb-14 h-10 w-[180px] min-[900px]:mb-16" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="cast text-[clamp(30px,3.4vw,44px)]">From the job</h2>
          <Link href="/services" className="btn btn-line">
            See the work
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 min-[900px]:mt-12 min-[900px]:grid-cols-3 min-[900px]:gap-8">
          {jobs.map((j, i) => (
            <li key={j.src} className={`${i === 0 ? "col-span-2 min-[900px]:col-span-1" : ""} ${i === 1 ? "min-[900px]:mt-12" : ""}`}>
              <div className={`frame ${["-rotate-[1.2deg]", "rotate-[1deg]", "-rotate-[.6deg]"][i]}`}>
                <div className={`photo ${i === 0 ? "aspect-[4/3] min-[900px]:aspect-[4/5]" : "aspect-[4/5]"}`}>
                  <Image src={j.src} alt={j.alt} fill sizes="(min-width: 900px) 360px, (min-width: 600px) 50vw, 90vw" className="object-cover" />
                </div>
              </div>
              <p className="cond mt-4 text-[15px] text-stone">{j.caption}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
