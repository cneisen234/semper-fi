import Link from "next/link";
import type { ComponentProps } from "react";

const LOOKS = { navy: "btn-navy", line: "btn-line", light: "btn-light" };

type Pressed = Omit<ComponentProps<"button">, "className">;
type Goes = Omit<ComponentProps<typeof Link>, "className" | "href"> & { href: string };

/** Another website opens beside this one. */
const beside = (href: string) => href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer", prefetch: false };

/** Every button on the site. With an `href` it goes to a page, or calls. `light`: on the navy field. */
export function Button({ look = "navy", compact = false, ...rest }: { look?: keyof typeof LOOKS; compact?: boolean } & (Pressed | Goes)) {
  const className = `btn ${LOOKS[look]}${compact ? " btn-compact" : ""}`;
  return "href" in rest ? <Link {...rest} {...beside(rest.href)} className={className} /> : <button type="button" {...rest} className={className} />;
}

const LINK_LOOKS = {
  strong: "font-bold text-ink underline-offset-4 hover:underline",
  email: "text-[18px] font-bold text-ink underline-offset-4 hover:underline",
  phone: "cast text-[clamp(28px,3.2vw,38px)] text-lead hover:underline",
  google: "cond inline-flex items-center gap-2 text-[17px] text-ink hover:underline",
  more: "cond inline-flex min-h-6 items-center text-[17px] text-ink underline underline-offset-4 hover:text-lead",
  onNavy: "font-bold text-on-lead underline underline-offset-4",
  footer: "hover:text-on-lead hover:underline",
  footerPhone: "font-bold text-on-lead hover:underline",
  credit: "font-bold text-on-lead/80 hover:text-on-lead hover:underline",
  underlined: "underline hover:text-on-lead",
};

/** A link in or under a text. */
export function TextLink({ look, ...rest }: { look: keyof typeof LINK_LOOKS } & Goes) {
  return <Link {...rest} {...beside(rest.href)} className={LINK_LOOKS[look]} />;
}
