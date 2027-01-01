import type { ReactNode } from "react";
import { stars } from "@/lib/brush-star";
import { BrushStar } from "./Marks";
import StoneWall from "./StoneWall";

/** The navy field, from the stone wall down. */
export default function NavyField({ children }: { children: ReactNode }) {
  return (
    <>
      <StoneWall look="edge" />
      <section className="field on-navy">
        <BrushStar star={stars.field} className="big-star" />
        <div className="wrap relative pb-20 pt-14 min-[900px]:pb-[104px] min-[900px]:pt-20">{children}</div>
      </section>
    </>
  );
}
