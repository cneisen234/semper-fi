import type { Metadata } from "next";
import { BrushStar } from "@/components/Marks";
import { google, reviews, sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Reviews",
  description: `Google reviews for ${sf.shortName} in ${sf.town}: chimney sweeping, inspections and hearth appliance installs.`,
};

// The first review is shown large; the rest sit beneath it.
const [lead, ...rest] = reviews;

export default function Reviews() {
  return (
    <section className="wrap pb-10 pt-12 min-[900px]:pt-[92px]">
      <h1 className="cast text-[40px] min-[900px]:text-[clamp(48px,5.6vw,72px)]">Reviews</h1>
      <a href={google.url} target="_blank" rel="noopener noreferrer" className="cond mt-6 inline-flex items-center gap-2 text-[17px] text-ink no-underline hover:underline">
        <BrushStar className="h-4 w-4 text-lead" />
        {google.count} reviews on Google
      </a>

      {/* The first one, large; the rest beneath it */}
      <figure className="mt-12 border-t border-line pt-10 min-[900px]:mt-16 min-[900px]:pt-12">
        <blockquote className="review-lead relative pl-10 min-[900px]:pl-14">
          <span aria-hidden="true" className="review-mark">
            &ldquo;
          </span>
          {lead.text}
        </blockquote>
        <figcaption className="cond mt-5 pl-10 text-[15px] text-stone min-[900px]:pl-14">
          <b className="font-bold text-ink">{lead.name}</b> · Google review
        </figcaption>
      </figure>

      <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 min-[900px]:mt-16 min-[900px]:grid-cols-3">
        {rest.map((r) => (
          <li key={r.name} className="border-t border-line pt-7">
            <figure>
              <blockquote className="relative pl-7 text-[17px] leading-[1.65]">
                <span aria-hidden="true" className="review-mark review-mark-sm">
                  &ldquo;
                </span>
                {r.text}
              </blockquote>
              <figcaption className="cond mt-4 pl-7 text-[15px] text-stone">
                <b className="font-bold text-ink">{r.name}</b> · Google review
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
