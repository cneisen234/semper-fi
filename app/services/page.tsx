import type { Metadata } from "next";
import type { ReactNode } from "react";
import ChimneyParts from "@/components/ChimneyParts";
import NightCabin from "@/components/NightCabin";
import PutTogether from "@/components/PutTogether";
import SootDepth from "@/components/SootDepth";
import ThroughWall from "@/components/ThroughWall";
import { Intro, StarTitle } from "@/components/Title";
import WorkGallery, { type GallerySlide, type JobThings } from "@/components/WorkGallery";
import { inspectRule, insertParts, insertRule, stoveParts, stoveRule, sweepRule, wallRule } from "@/lib/chimney";

export const metadata: Metadata = {
  title: "Services",
  description: "Chimney sweeping, inspections and hearth appliance installs from Patrick Harder in Hillman, Michigan, a certified chimney sweep through the Chimney Safety Institute of America.",
};

const sweep = "Sweeping and inspections";
const wall = "Through-the-wall chimneys";
const pellet = "Pellet stove installs";
const hearth = "Stoves and inserts";
const jobThings: JobThings = {
  [sweep]: { thing: "brush" },
  [wall]: { thing: "wall-pipe" },
  [pellet]: { thing: "pellet-stove", lit: "pellet-stove-fire" },
  [hearth]: { thing: "insert-part-insert", lit: "insert-part-insert-fire" },
};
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
  { job: hearth, src: "/photos/wood-stove-knotty-pine.webp", name: "Wood stove", alt: "A black wood stove on a tile hearth in a knotty pine room, with its stove pipe running up to the ceiling." },
  { job: hearth, src: "/photos/fireplace-insert-fieldstone.webp", name: "Fireplace insert", alt: "A black fireplace insert set into a fieldstone fireplace." },
];

/** One thing worth knowing, with its picture under it. `onNavy`: for a light picture only, his black stoves and pipe get lost on it. */
function Explainer({ id, title, intro, onNavy = false, children }: { id: string; title: string; intro: string; onNavy?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={onNavy ? "band band-navy on-navy" : "band"}>
      <div className="wrap">
        <StarTitle as="h2" look="section" onNavy={onNavy}>
          {title}
        </StarTitle>
        <div className="mb-10 mt-5">
          <Intro look={onNavy ? "onNavy" : "page"}>{intro}</Intro>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <NightCabin />
      <Explainer id="sweeping" title="When to sweep" intro={sweepRule}>
        <SootDepth />
      </Explainer>
      <Explainer id="inspections" title="Inside a chimney" intro={inspectRule} onNavy>
        <ChimneyParts />
      </Explainer>
      <Explainer id="installs" title="Putting in a wood stove" intro={stoveRule}>
        <PutTogether set="stove" parts={stoveParts} alt="A pine room cut open, with the attic and the roof above it." />
      </Explainer>
      <Explainer id="inserts" title="Putting in a fireplace insert" intro={insertRule}>
        <PutTogether set="insert" parts={insertParts} alt="An old fieldstone fireplace and its chimney, cut in half." />
      </Explainer>
      <Explainer id="through-the-wall" title="Through the wall" intro={wallRule}>
        <ThroughWall />
      </Explainer>
      <section id="photos" className="band">
        <div className="wrap">
          <WorkGallery
            slides={chimneys}
            things={jobThings}
            label="Chimney photos"
            intro={
              <StarTitle as="h2" look="section">
                Chimney work
              </StarTitle>
            }
          />
        </div>
      </section>
    </>
  );
}
