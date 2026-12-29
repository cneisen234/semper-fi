import Image from "next/image";

const SHAPES = { tall: "aspect-[4/5]", portrait: "aspect-[5/6]", wideOnPhone: "aspect-[4/3] min-[900px]:aspect-[4/5]" };

type Props = {
  src: string;
  alt: string;
  shape?: keyof typeof SHAPES;
  sizes: string;
  /** The photo the page opens with. */
  first?: boolean;
  /** Shows more of the photo's lower half. */
  lower?: boolean;
  /** Its place, width and tilt. */
  className: string;
};

/** One of his photos, matted and framed. */
export default function Photo({ src, alt, shape = "tall", sizes, first = false, lower = false, className }: Props) {
  return (
    <div className={`frame ${className}`}>
      <div className={`photo ${SHAPES[shape]}`}>
        <Image src={src} alt={alt} fill sizes={sizes} {...(first && { loading: "eager", fetchPriority: "high" })} className={`object-cover ${lower ? "object-[50%_60%]" : ""}`} />
      </div>
    </div>
  );
}
