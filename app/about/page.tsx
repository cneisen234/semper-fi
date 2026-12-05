import type { Metadata } from "next";
import { Patch } from "@/components/Marks";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "About",
  description: `${sf.owner}, ${sf.ownerTitle}: a certified chimney sweep in ${sf.town}.`,
};

// Only what Patrick has published or Chris has confirmed: his name and rank
// [card], his certification and his own words [fb], and where he's based.
// The patch is the one spot on the site where red, white and blue meet.
export default function About() {
  return (
    <section className="wrap pb-16 pt-12 min-[900px]:pb-24 min-[900px]:pt-[92px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 min-[900px]:grid-cols-[.8fr_1.2fr] min-[900px]:gap-[88px]">
        <div className="flex justify-center min-[900px]:order-2 min-[900px]:justify-start">
          <Patch
            size="lg"
            title={sf.shortName}
            className="h-[220px] w-[220px] -rotate-[7deg] drop-shadow-[0_14px_22px_rgba(20,25,40,0.28)] min-[900px]:h-[300px] min-[900px]:w-[300px]"
          />
        </div>

        <div className="min-[900px]:order-1">
          <p className="label">About</p>
          <h1 className="cast mt-[18px] text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]">{sf.owner}</h1>
          <p className="cond mt-5 text-[18px] text-ink">{sf.ownerTitle}</p>
          <p className="mt-8 max-w-[30em] text-[19px] leading-[1.6] text-stone">
            {sf.certified} I sweep chimneys and do inspections. {sf.installs}
          </p>
          <p className="mt-6 text-[17px] text-stone">Based in {sf.town}.</p>
        </div>
      </div>
    </section>
  );
}
