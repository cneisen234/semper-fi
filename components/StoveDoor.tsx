import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { services } from "@/lib/semper-fi";

type Service = (typeof services)[number];

/** Each service's part of the night cabin: its middle, as a share of the picture, and how close its door looks. */
const VIEWS: Record<Service["key"], { x: number; y: number; zoom: number }> = {
  sweeping: { x: 0.552, y: 0.4, zoom: 7 },
  inspections: { x: 0.672, y: 0.475, zoom: 6.2 },
  installs: { x: 0.782, y: 0.7, zoom: 7.4 },
};

type Props = { service: Service } & ({ href: string } | { isOpen: boolean; onOpen: () => void });

/** A stove door onto one service's part of the cabin. Pressed, it opens; with an `href` it goes there, and opens under the cursor. */
export default function StoveDoor({ service, ...rest }: Props) {
  const { x, y, zoom } = VIEWS[service.key];
  const door = (
    <>
      <span className="stove-box" aria-hidden="true" style={{ "--x": x, "--y": y, "--zoom": zoom } as CSSProperties}>
        <span className="stove-view">
          <span>
            <Image src="/drawn/cabin-night.webp" alt="" fill sizes="1400px" />
            <Image src={`/drawn/light-${service.key}.webp`} alt="" fill sizes="1400px" className="night-light" />
          </span>
        </span>
        <span className="stove-door">
          <span className="stove-glass" />
          <span className="stove-handle" />
        </span>
      </span>
      <span className="stove-name">{service.name}</span>
    </>
  );
  return "href" in rest ? (
    <Link href={rest.href} className="stove-button">
      {door}
    </Link>
  ) : (
    <button type="button" className="stove-button" aria-pressed={rest.isOpen} onClick={rest.onOpen}>
      {door}
    </button>
  );
}
