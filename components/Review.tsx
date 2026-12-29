import type { reviews } from "@/lib/semper-fi";

const LOOKS = {
  lead: { words: "review-lead pl-10 min-[900px]:pl-14", mark: "review-mark-lead", name: "mt-5 pl-10 min-[900px]:pl-14" },
  small: { words: "pl-7 text-[17px] leading-[1.65]", mark: "review-mark-small", name: "mt-4 pl-7" },
};

/** One customer's words. */
export default function Review({ look, review }: { look: keyof typeof LOOKS; review: (typeof reviews)[number] }) {
  const { words, mark, name } = LOOKS[look];
  return (
    <figure>
      <blockquote className={`relative ${words}`}>
        <span aria-hidden="true" className={`review-mark ${mark}`}>
          &ldquo;
        </span>
        {review.text}
      </blockquote>
      <figcaption className={`caption ${name}`}>
        <b className="font-bold text-ink">{review.name}</b> · Google review
      </figcaption>
    </figure>
  );
}
