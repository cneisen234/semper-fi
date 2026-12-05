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

// Show, don't tell (Chris, 2026-12-05): his photos carry the page. Sweeping and
// inspections share one gallery of the chimneys, named for what each photo
// shows; no photo claims which job it was.
const chimneys: GallerySlide[] = [
  { src: "/photos/stone-chimney-lake.webp", name: "Stone chimney", alt: "A fieldstone chimney with a stainless cap on a shingle roof, with pines and a lake behind." },
  { src: "/photos/chimney-pipe-roof.webp", name: "Tall pipe", alt: "A tall stainless chimney pipe with a cap, rising through a shingle roof." },
  { src: "/photos/chimney-pipe-roof-trees.webp", name: "Pipe and cap", alt: "A stainless chimney pipe and cap on a shingle roof, with bare trees behind." },
  { src: "/photos/chimney-pipe-braced-woods.webp", name: "Braced pipe", alt: "A stainless chimney pipe held by a three-legged brace on a roof, in the woods." },
  { src: "/photos/chimney-pipe-attic.webp", name: "In the attic", alt: "A stainless chimney pipe passing up through an attic, between insulated rafters." },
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

      {/* ---- Sweeping and inspections: one gallery of the chimneys. Room below for the chimney and its smoke ---- */}
      <section className="wrap pb-[300px] pt-16 min-[900px]:pb-[340px] min-[900px]:pt-24">
        <WorkGallery
          slides={chimneys}
          label="Chimney photos"
          intro={<StarHeading className="cast text-[clamp(30px,3.4vw,44px)]">Chimney sweeping and inspections</StarHeading>}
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
