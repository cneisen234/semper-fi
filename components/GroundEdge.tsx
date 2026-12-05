import { Chimney, Smoke } from "@/components/Marks";

// The edge into a navy field: the ground line, the brick chimney standing on it
// and its smoke. The ground sits in front of the chimney's base. The section
// above needs room at its bottom for the chimney and smoke (about 300px).
export default function GroundEdge() {
  return (
    <div className="edge" aria-hidden="true">
      <svg className="curve" viewBox="0 0 1440 130" preserveAspectRatio="none">
        <path d="M-10 78 C 170 58, 330 90, 560 72 S 930 42, 1160 60 S 1360 78, 1450 66" fill="none" stroke="#62656E" strokeOpacity=".3" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="stack">
        <Smoke className="smoke" />
        <Chimney className="chimney" />
      </div>
      <svg className="curve ground" viewBox="0 0 1440 130" preserveAspectRatio="none">
        <path d="M0 92 C 180 70, 330 104, 560 86 S 930 56, 1160 74 S 1360 92, 1440 80 L1440 130 L0 130 Z" fill="var(--lead)" />
      </svg>
    </div>
  );
}
