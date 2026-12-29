import { sf } from "@/lib/semper-fi";
import { TextLink } from "./Button";

/** His email. Where there's little room it wraps at the @, not in the middle of a word. */
export default function EmailAddress({ look }: { look: "email" | "footer" }) {
  const [name, host] = sf.email.split("@");
  return (
    <TextLink look={look} href={`mailto:${sf.email}`}>
      {name}
      <wbr />@{host}
    </TextLink>
  );
}
