import Image from "next/image";

type Props = {
  name: string;
  /** Its drawing in public/drawn. */
  thing: string;
  /** The same drawing with its fire lit, shown while it's picked. */
  lit?: string;
  /** `pick`: the picked one stands forward. `place`: once it's in place, only its outline stays on the floor. */
  kind: "pick" | "place";
  isOn: boolean;
  onPress: () => void;
};

/** A button that is the thing itself, with its name under it. */
export default function ThingButton({ name, thing, lit, kind, isOn, onPress }: Props) {
  return (
    <button type="button" className="thing" data-kind={kind} aria-pressed={isOn} onClick={onPress}>
      <span className="thing-picture">
        <Image src={`/drawn/${thing}.webp`} alt="" fill sizes="180px" />
        {lit && <Image src={`/drawn/${lit}.webp`} alt="" fill sizes="180px" className="thing-fire" />}
      </span>
      <span className="thing-name">{name}</span>
    </button>
  );
}
