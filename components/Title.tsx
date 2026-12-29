import type { ReactNode } from "react";
import { BrushStar } from "./Marks";

const LOOKS = {
  home: "hero-title mb-7 mt-[18px] text-[clamp(30px,9.4vw,34px)] min-[900px]:text-[clamp(40px,5.2vw,68px)]",
  page: "[.label+&]:mt-[18px] text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]",
  message: "max-w-[14em] text-[34px] min-[900px]:text-[clamp(40px,5vw,60px)]",
  field: "mb-[52px] mt-4 max-w-[13em] text-[clamp(32px,3.8vw,50px)]",
  section: "text-[clamp(30px,3.4vw,44px)]",
  service: "text-[24px]",
};

type Props = { as: "h1" | "h2" | "span"; look: keyof typeof LOOKS; children: ReactNode };

/** Every title on the site. `look`: its size, and the room around it. */
export default function Title({ as: Tag, look, children }: Props) {
  return <Tag className={`cast ${LOOKS[look]}`}>{children}</Tag>;
}

/** A title marked with the brush star, in line with its first line at any size. `field`: on the navy field. */
export function StarTitle({ as: Tag, look, field = false, children }: Props & { field?: boolean }) {
  return (
    <Tag className={`cast star-head ${LOOKS[look]}`}>
      <BrushStar className={`star ${field ? "text-haze" : "text-lead"}`} />
      <span>{children}</span>
    </Tag>
  );
}

const INTROS = { page: "max-w-[30em] text-stone", narrow: "max-w-[24em] text-stone", field: "text-on-lead/85" };

/** The larger text under a title. */
export const Intro = ({ look = "page", children }: { look?: keyof typeof INTROS; children: ReactNode }) => <p className={`text-[19px] leading-[1.6] ${INTROS[look]}`}>{children}</p>;
