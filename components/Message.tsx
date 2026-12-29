import type { ReactNode } from "react";
import { SmokeWisp } from "./Marks";
import Title, { Intro } from "./Title";

/** A whole page with only one thing to say. */
export default function Message({ title, button, children }: { title: string; button: ReactNode; children: ReactNode }) {
  return (
    <section className="wrap pb-[160px] pt-[88px] min-[900px]:pt-[120px]">
      <Title as="h1" look="message">
        {title}
      </Title>
      <SmokeWisp className="mt-10 mb-8 h-10 w-[180px]" />
      <Intro>{children}</Intro>
      <div className="mt-9 flex">{button}</div>
    </section>
  );
}
