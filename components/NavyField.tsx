import type { ReactNode } from "react";
import { stars } from "@/lib/brush-star";
import GroundEdge from "./GroundEdge";
import { BrushStar } from "./Marks";

const ROOMS = { links: "pb-[150px] min-[900px]:pb-[104px]", photos: "pb-[120px] min-[900px]:pb-[112px]" };

/** The navy field, from the ground and the chimney down. `room`: the space under what's in it. */
export default function NavyField({ room, children }: { room: keyof typeof ROOMS; children: ReactNode }) {
  return (
    <>
      <GroundEdge />
      <section className="field on-navy">
        <BrushStar star={stars.field} className="big-star" />
        <div className={`wrap relative pt-10 min-[900px]:pt-14 ${ROOMS[room]}`}>{children}</div>
      </section>
    </>
  );
}
