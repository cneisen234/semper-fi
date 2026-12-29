import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Title, { Intro } from "@/components/Title";
import TruckMark from "@/components/TruckMark";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "About",
  description: `${sf.owner}, ${sf.ownerTitle}: a certified chimney sweep in ${sf.town}.`,
};

export default function About() {
  return (
    <section className="wrap pb-16 pt-12 min-[900px]:pb-24 min-[900px]:pt-[92px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 min-[900px]:grid-cols-[.8fr_1.2fr] min-[900px]:items-start min-[900px]:gap-[88px]">
        <div className="flex justify-center min-[900px]:order-2 min-[900px]:mt-[calc(35px+0.13*clamp(48px,5.6vw,72px))] min-[900px]:justify-start">
          <Photo src="/photos/patrick-harder.webp" alt={sf.owner} shape="portrait" sizes="(min-width: 900px) 480px, 300px" first className="w-[min(300px,100%)] -rotate-[1.4deg] min-[900px]:w-[min(480px,100%)]" />
        </div>

        <div className="min-[900px]:order-1">
          <p className="label">About</p>
          <Title as="h1" look="page">
            {sf.owner}
          </Title>
          <p className="cond mt-5 mb-8 text-[18px] text-ink">{sf.ownerTitle}</p>
          <Intro>
            {sf.certified} I sweep chimneys and do inspections. {sf.installs}
          </Intro>
          <p className="mt-6 text-[17px] text-stone">Based in {sf.town}.</p>
          <div className="mt-16 w-full max-w-[360px] min-[900px]:mt-12 min-[900px]:max-w-[420px]">
            <TruckMark />
          </div>
        </div>
      </div>
    </section>
  );
}
