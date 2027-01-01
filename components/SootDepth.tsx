import Image from "next/image";
import { inches } from "@/lib/chimney";

const TILES = [
  { src: "/drawn/flue-swept.webp", says: "Swept", alt: "A cut piece of clay flue tile, its inside face clean, with a ruler standing on it." },
  { src: "/drawn/flue-sooty.webp", says: "Time for a sweep", alt: `The same piece of flue tile under ${inches.sweepAt} of black soot, measured by the ruler.`, isDeep: true },
];

/** The same piece of flue, swept and ready for a sweep. */
export default function SootDepth() {
  return (
    <div className="grid gap-10 min-[700px]:grid-cols-2 min-[700px]:gap-12">
      {TILES.map(({ src, says, alt, isDeep }) => (
        <figure key={src} className="pr-14">
          <div className="relative aspect-[3/2]">
            <Image src={src} alt={alt} fill sizes="(min-width: 700px) 540px, 92vw" />
            {isDeep && (
              <span className="soot-mark" aria-hidden="true">
                <span>{inches.short}</span>
              </span>
            )}
          </div>
          <figcaption className="cast mt-4 text-[22px] min-[900px]:text-[26px]">{says}</figcaption>
        </figure>
      ))}
    </div>
  );
}
