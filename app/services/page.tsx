import type { Metadata } from "next";
import Image from "next/image";
import GroundEdge from "@/components/GroundEdge";
import { BrushStar } from "@/components/Marks";
import StarHeading from "@/components/StarHeading";
import WorkGallery, { type GallerySlide } from "@/components/WorkGallery";
import { stars } from "@/lib/brush-star";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Services",
  description: "Chimney sweeping, inspections and hearth appliance installs from Patrick Harder in Hillman, Michigan, a certified chimney sweep through the Chimney Safety Institute of America.",
};

// Show, don't tell (Chris, 2026-12-05): his photos carry the page. One gallery,
// grouped by job (Chris, 2026-12-17); chips are named for what each photo shows.
// "Through-the-wall chimneys" is Patrick's "through the wall": the stove pipe
// goes out through the house wall and a chimney runs up the outside.
const sweep = "Sweeping and inspections";
const wall = "Through-the-wall chimneys";
const pellet = "Pellet stove installs";
const chimneys: GallerySlide[] = [
  { job: sweep, src: "/photos/stone-chimney-lake.webp", name: "Stone chimney liner", alt: "A fieldstone chimney with a stainless cap on a shingle roof, with pines and a lake behind." },
  { job: sweep, src: "/photos/chimney-pipe-roof-trees.webp", name: "Pipe and cap", alt: "A stainless chimney pipe and cap on a shingle roof, with bare trees behind." },
  { job: sweep, src: "/photos/chimney-pipe-braced-woods.webp", name: "Braced pipe", alt: "A stainless chimney pipe held by a three-legged brace on a roof, in the woods." },
  { job: sweep, src: "/photos/chimney-pipe-attic.webp", name: "In the attic", alt: "A stainless chimney pipe passing up through an attic, between insulated rafters." },
  { job: wall, src: "/photos/through-wall-brick-chimney.webp", name: "Beside a brick chimney", alt: "A stainless chimney pipe on a black steel stand, coming out of a cream-sided wall and running up past a green roof, braced above it, beside an old brick chimney." },
  { job: wall, src: "/photos/through-wall-stove.webp", name: "The stove inside", alt: "A small black wood stove on a tile hearth in a corner lined with corrugated metal, its black stove pipe running into the wall." },
  { job: wall, src: "/photos/through-wall-side.webp", name: "Side view", alt: "A stainless chimney pipe on a black steel stand running up the side of a house past the eaves, with snowy woods behind." },
  { job: wall, src: "/photos/through-wall-gable.webp", name: "Gable end", alt: "A stainless chimney pipe on a black steel stand up the gable end of a tan-sided house, braced above the roof, with snow on the ground." },
  { job: pellet, src: "/photos/pellet-knotty-pine.webp", name: "Knotty pine corner", alt: "A lit black pellet stove on a black hearth pad in the corner of a knotty pine room." },
  { job: pellet, src: "/photos/pellet-by-door.webp", name: "Beside the door", alt: "A lit black ComfortBilt pellet stove on a black hearth pad beside a door, with a framed drawing on the wall above." },
  { job: pellet, src: "/photos/pellet-by-window.webp", name: "In front of the window", alt: "A ComfortBilt pellet stove on a brown hearth pad in front of a window with white curtains." },
  { job: pellet, src: "/photos/pellet-cast-iron.webp", name: "Cast iron stove", alt: "A lit cast iron pellet stove with arched glass doors on a tile hearth, in a corner beside a white brick wall." },
  { job: pellet, src: "/photos/pellet-slate-corner.webp", name: "Slate tile corner", alt: "A gray Alpine Series pellet stove on a flagstone floor, in a corner lined with slate tile." },
  { job: pellet, src: "/photos/pellet-vent-behind-stove.webp", name: "Vent behind the stove", alt: "The pellet stove's vent pipe running from the back of the stove into the slate tile wall." },
  { job: pellet, src: "/photos/pellet-vent-up-wall.webp", name: "Vent up the wall", alt: "A pellet vent pipe coming out of white siding near the ground and running up the wall to an elbow and cap." },
  { job: pellet, src: "/photos/pellet-vent-siding.webp", name: "Vent under a window", alt: "A pellet vent pipe with its cap coming straight out of tan siding under a window, through a metal wall plate." },
  { job: pellet, src: "/photos/pellet-vent-red-wall.webp", name: "Vent on a red wall", alt: "A pellet vent pipe with a flat cap coming out of a red-painted wall through a metal wall plate." },
  { job: pellet, src: "/photos/pellet-vent-garage.webp", name: "Vent by the garage", alt: "A pellet vent pipe coming out of gray siding beside an open garage door, above a garden bed." },
];

function Photo({ src, alt, tilt }: { src: string; alt: string; tilt: string }) {
  return (
    <div className={`frame ${tilt}`}>
      <div className="photo aspect-[4/5]">
        <Image src={src} alt={alt} fill sizes="(min-width: 900px) 260px, 45vw" className="object-cover" />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      {/* ---- Header ---- */}
      <section className="wrap pt-12 min-[900px]:pt-[92px]">
        <h1 className="cast text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]">Services</h1>
        <p className="mt-6 max-w-[30em] text-[19px] leading-[1.6] text-stone">{sf.certified}</p>
      </section>

      {/* ---- The chimney work: one gallery, grouped by job. Room below for the chimney and its smoke ---- */}
      <section className="wrap pb-[300px] pt-16 min-[900px]:pb-[340px] min-[900px]:pt-24">
        <WorkGallery
          slides={chimneys}
          label="Chimney photos"
          intro={<StarHeading className="cast text-[clamp(30px,3.4vw,44px)]">Chimney work</StarHeading>}
        />
      </section>

      <GroundEdge />

      {/* ---- Hearth appliance installs: the navy field ---- */}
      <section className="field on-navy">
        <BrushStar star={stars.field} className="big-star" />
        <div className="wrap relative pb-[120px] pt-10 min-[900px]:pb-[112px] min-[900px]:pt-14">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:gap-[72px]">
            <div>
              <StarHeading className="cast text-[clamp(30px,3.4vw,44px)]" starClassName="text-haze">
                Hearth appliance installs
              </StarHeading>
              <p className="mt-5 text-[19px] leading-[1.6] text-on-lead/85">{sf.installs}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 min-[900px]:gap-6">
              <Photo src="/photos/wood-stove-knotty-pine.webp" alt="A black wood stove on a tile hearth in a knotty pine room, with its stove pipe running up to the ceiling." tilt="-rotate-[1.2deg]" />
              <Photo src="/photos/fireplace-insert-fieldstone.webp" alt="A black fireplace insert set into a fieldstone fireplace." tilt="rotate-[1deg] mt-10" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
