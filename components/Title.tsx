import type { ReactNode } from "react";
import { BrushStar } from "./Marks";

const LOOKS = {
  home: "hero-title mb-6 mt-4 text-[clamp(36px,11vw,46px)] min-[900px]:text-[clamp(42px,4.9vw,70px)]",
  page: "[.label+&]:mt-[18px] text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]",
  message: "max-w-[14em] text-[34px] min-[900px]:text-[clamp(40px,5vw,60px)]",
  section: "text-[clamp(30px,3.4vw,44px)]",
};

type Props = { as: "h1" | "h2" | "span"; look: keyof typeof LOOKS; children: ReactNode };

/** Every title on the site. `look`: its size, and the room around it. */
export default function Title({ as: Tag, look, children }: Props) {
  return <Tag className={`cast ${LOOKS[look]}`}>{children}</Tag>;
}

/** A title marked with the brush star, in line with its first line at any size. `onNavy`: the star is white too. */
export function StarTitle({ as: Tag, look, onNavy = false, children }: Props & { onNavy?: boolean }) {
  return (
    <Tag className={`cast star-head ${LOOKS[look]}`}>
      <BrushStar className={`star ${onNavy ? "text-on-lead" : "text-lead"}`} />
      <span>{children}</span>
    </Tag>
  );
}

const INTROS = { page: "max-w-[30em] text-stone", narrow: "max-w-[24em] text-stone", onNavy: "max-w-[30em] text-on-lead/80" };

/** The larger text under a title. */
export const Intro = ({ look = "page", children }: { look?: keyof typeof INTROS; children: ReactNode }) => <p className={`text-[19px] leading-[1.6] ${INTROS[look]}`}>{children}</p>;
