import { monthAt } from "./dates";

export type Season = {
  id: "winter" | "spring" | "summer" | "fall";
  name: string;
  says: string;
  /** The service it calls for, on the Services page. */
  link: { href: string; label: string };
  /** What the picture at the top of Home shows. */
  alt: string;
};

/** A chimney's year, in order. Each season is three months, and winter starts in December. */
export const SEASONS: Season[] = [
  {
    id: "winter",
    name: "Winter",
    says: "Burning season. Call for a sweep or an inspection.",
    link: { href: "/services#inspections", label: "Inspections" },
    alt: "A cabin cut open in the snow, with the wood stove burning and smoke rising from its chimney.",
  },
  {
    id: "spring",
    name: "Spring",
    says: "Spring is a good time for an inspection.",
    link: { href: "/services#inspections", label: "Inspections" },
    alt: "A cabin cut open in spring, with the last snow on the grass and a light on in the attic where the chimney goes up.",
  },
  {
    id: "summer",
    name: "Summer",
    says: "Summer is a good time for a hearth install.",
    link: { href: "/services#installs", label: "Hearth appliance installs" },
    alt: "A cabin cut open in summer, with green trees around it and the stove cold.",
  },
  {
    id: "fall",
    name: "Fall",
    says: "Sweep season. Book before the first fire.",
    link: { href: "/services#sweeping", label: "Chimney sweeping" },
    alt: "A cabin cut open in fall, with a brush sweeping the soot out of its fieldstone chimney.",
  },
];

const MONTHS = 12;
export const MONTHS_EACH = MONTHS / SEASONS.length;

/** The season it is in Hillman. */
export const seasonAt = (date: Date) => SEASONS[Math.floor((monthAt(date) % MONTHS) / MONTHS_EACH)];
