import type { Metadata } from "next";
import { TextLink } from "@/components/Button";
import { BrushStar } from "@/components/Marks";
import Review from "@/components/Review";
import StoneWall from "@/components/StoneWall";
import Title from "@/components/Title";
import { google, reviews, sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Reviews",
  description: `Google reviews for ${sf.shortName} in ${sf.town}: chimney sweeping, inspections and hearth appliance installs.`,
};

const [lead, ...rest] = reviews;

export default function Reviews() {
  return (
    <>
    <section className="wrap pb-12 pt-12 min-[900px]:pb-16 min-[900px]:pt-[92px]">
      <div className="mb-6">
        <Title as="h1" look="page">
          Reviews
        </Title>
      </div>
      <TextLink look="google" href={google.url}>
        <BrushStar className="h-4 w-4 text-lead" />
        {google.count} reviews on Google
      </TextLink>

    </section>

      <div className="stone-room">
        <StoneWall look="behind" />
        <div className="wrap relative">
          <div className="stone-note">
            <Review look="lead" review={lead} />
          </div>
        </div>
      </div>

      <section className="wrap pb-24 pt-16 min-[900px]:pb-32 min-[900px]:pt-24">
      <ul className="grid grid-cols-1 gap-x-10 gap-y-10 min-[900px]:grid-cols-3">
        {rest.map((r) => (
          <li key={r.name} className="border-t border-line pt-7">
            <Review look="small" review={r} />
          </li>
        ))}
      </ul>
    </section>
    </>
  );
}
