"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { BrushStar } from "@/components/Marks";
import Zoom from "@/components/Zoom";

export type GallerySlide = { src: string; alt: string; name: string };

// The photo gallery: one of his photos at a time in the site's matted frame,
// with arrows, swipe, arrow keys, dots and a counter, named chips to pick a
// photo, and a tap for full size (components/Zoom.tsx). Slides lazy-load.

function Arrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === 1 ? "Next photo" : "Previous photo"}
      onClick={onClick}
      className={`gallery-arrow ${dir === 1 ? "-right-3 sm:-right-5" : "-left-3 sm:-left-5"}`}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={dir === 1 ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
      </svg>
    </button>
  );
}

export default function WorkGallery({ slides, intro, label }: { slides: GallerySlide[]; intro: ReactNode; label: string }) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const go = useCallback((dir: number) => setActive((a) => (a + dir + count) % count), [count]);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 min-[900px]:grid-cols-[1fr_minmax(0,27rem)] min-[900px]:gap-[72px]">
      <div>
        {intro}
        {/* Pick a photo by name */}
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {slides.map((s, i) => (
            <li key={s.src}>
              <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} className="gallery-chip">
                {/* the photo showing is marked with the star, the way the navbar marks the current page */}
                {i === active ? <BrushStar className="chip-star" /> : null}
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="relative mx-auto w-full max-w-[27rem] px-2 sm:px-0"
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="relative pt-6">
          <div className="frame rotate-[1deg]">
            {/* the frame's crown: the brush star */}
            <span className="gallery-crown" aria-hidden="true">
              <BrushStar className="h-6 w-6 text-lead" />
            </span>
            <div
              className="photo"
              onTouchStart={(e) => {
                touchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
                {slides.map((s, i) => (
                  <div key={s.src} className="min-w-full" aria-hidden={i !== active} aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${s.name}`}>
                    <Zoom src={s.src} alt={s.alt} focusable={i === active} className="block">
                      <div className="relative aspect-[4/5] w-full">
                        <Image src={s.src} alt={s.alt} fill className="object-cover" sizes="(min-width: 900px) 432px, 92vw" />
                      </div>
                    </Zoom>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Arrow dir={-1} onClick={() => go(-1)} />
          <Arrow dir={1} onClick={() => go(1)} />
        </div>

        {/* Dots and counter */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <div className="flex justify-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show ${s.name}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className="h-2.5 rounded-full transition-all"
                style={{ width: i === active ? 22 : 10, background: i === active ? "var(--pop)" : "var(--line)" }}
              />
            ))}
          </div>
          <p className="cond text-[15px] text-stone">
            {active + 1} / {count}
          </p>
        </div>
      </div>
    </div>
  );
}
