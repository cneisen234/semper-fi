import type { Metadata } from "next";
import { TextLink } from "@/components/Button";
import ContactCard from "@/components/ContactCard";
import Title, { Intro } from "@/components/Title";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or write to ${sf.owner} at ${sf.shortName} in ${sf.town}: ${sf.phone}.`,
};

export default function Contact() {
  return (
    <section className="wrap pb-24 pt-12 min-[900px]:pb-36 min-[900px]:pt-[92px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[88px] min-[900px]:grid-cols-2 min-[900px]:gap-[72px]">
        <div>
          <Title as="h1" look="page">
            Contact
          </Title>
          <div className="mt-6">
            <Intro look="narrow">
              Call or write to {sf.ownerFirst}, or message him on{" "}
              <TextLink look="strong" href={sf.facebook}>
                Facebook
              </TextLink>
              .
            </Intro>
          </div>
        </div>
        <div className="min-[900px]:mt-6">
          <ContactCard />
        </div>
      </div>
    </section>
  );
}
