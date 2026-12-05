import type { Metadata } from "next";
import ContactCard from "@/components/ContactCard";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or write to ${sf.owner} at ${sf.shortName} in ${sf.town}: ${sf.phone}.`,
};

// A contact info page, not a form: no form unless Patrick asks for one (Chris, 2026-12-05).
export default function Contact() {
  return (
    <section className="wrap pb-16 pt-12 min-[900px]:pb-24 min-[900px]:pt-[92px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[88px] min-[900px]:grid-cols-2 min-[900px]:gap-[72px]">
        <div>
          <h1 className="cast text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]">Contact</h1>
          <p className="mt-6 max-w-[24em] text-[19px] leading-[1.6] text-stone">
            Call or write to {sf.ownerFirst}, or message him on{" "}
            <a href={sf.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline-offset-4 hover:underline">
              Facebook
            </a>
            .
          </p>
        </div>
        <div className="min-[900px]:mt-6">
          <ContactCard />
        </div>
      </div>
    </section>
  );
}
