import type { Metadata } from "next";
import Image from "next/image";
import TruckMark from "@/components/TruckMark";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "About",
  description: `${sf.owner}, ${sf.ownerTitle}: a certified chimney sweep in ${sf.town}.`,
};

// Only what Patrick has published or Chris has confirmed: his name and rank
// [card], his certification and his own words [fb], and where he's based.
// His photo is the one Patrick sent (2026-12-12), cut out of the store's dark
// ceiling and set on a slate-blue backdrop so it stands off the mat and page.
export default function About() {
  return (
    <section className="wrap pb-16 pt-12 min-[900px]:pb-24 min-[900px]:pt-[92px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 min-[900px]:grid-cols-[.8fr_1.2fr] min-[900px]:items-start min-[900px]:gap-[88px]">
        <div className="flex justify-center min-[900px]:order-2 min-[900px]:mt-[calc(35px+0.13*clamp(48px,5.6vw,72px))] min-[900px]:justify-start">
          <div className="frame w-[min(300px,100%)] -rotate-[1.4deg] min-[900px]:w-[min(480px,100%)]">
            <div className="photo aspect-[5/6]">
              <Image
                src="/photos/patrick-harder.webp"
                alt={sf.owner}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 900px) 480px, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="min-[900px]:order-1">
          <p className="label">About</p>
          <h1 className="cast mt-[18px] text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]">{sf.owner}</h1>
          <p className="cond mt-5 text-[18px] text-ink">{sf.ownerTitle}</p>
          <p className="mt-8 max-w-[30em] text-[19px] leading-[1.6] text-stone">
            {sf.certified} I sweep chimneys and do inspections. {sf.installs}
          </p>
          <p className="mt-6 text-[17px] text-stone">Based in {sf.town}.</p>

          {/* his truck lettering closes his bio, like a sign-off under the text */}
          <TruckMark className="mt-16 block h-auto w-full max-w-[360px] min-[900px]:mt-12 min-[900px]:max-w-[420px]" />
        </div>
      </div>
    </section>
  );
}
