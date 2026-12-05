import { BrushStar } from "@/components/Marks";

// The site's standard for a heading marked with the brush star: the star sits in
// line with the heading, in front of it, centered on its first line, and sized
// from the heading's own type, so it lines up at any size (Chris, 2026-12-05).
// Wrapped lines stay aligned with the text, not under the star.
export default function StarHeading({
  as: Tag = "h2",
  className = "",
  starClassName = "text-lead",
  children,
}: {
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  starClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={`star-head ${className}`}>
      <BrushStar className={`star ${starClassName}`} />
      <span>{children}</span>
    </Tag>
  );
}
