import type { Metadata } from "next";
import Link from "next/link";
import { SmokeWisp } from "@/components/Marks";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Page not found",
  description: `That page isn't on the ${sf.shortName} site.`,
};

export default function NotFound() {
  return (
    <section className="wrap pb-[160px] pt-[88px] min-[900px]:pt-[120px]">
      <h1 className="cast max-w-[14em] text-[34px] min-[900px]:text-[clamp(40px,5vw,60px)]">That page isn&rsquo;t here.</h1>
      <SmokeWisp className="mt-10 h-10 w-[180px]" />
      <p className="mt-8 max-w-[30em] text-[19px] leading-[1.6] text-stone">
        It may have moved. Head back home, or call {sf.ownerFirst} at{" "}
        <a href={sf.phoneHref} className="font-bold text-ink underline-offset-4 hover:underline">
          {sf.phone}
        </a>
        .
      </p>
      <div className="mt-9 flex flex-wrap gap-3.5">
        <Link href="/" className="btn">
          Back home
        </Link>
      </div>
    </section>
  );
}
