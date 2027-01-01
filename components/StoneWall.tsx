const LOOKS = { edge: "stones-edge", behind: "stones-behind" };

/** A dry fieldstone wall. `edge`: its top course, where a page meets a navy field or the footer. `behind`: the wall itself. */
export default function StoneWall({ look }: { look: keyof typeof LOOKS }) {
  return <div className={LOOKS[look]} aria-hidden="true" />;
}
