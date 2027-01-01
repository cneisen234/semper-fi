"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { BrushStar } from "@/components/Marks";
import ThingButton from "@/components/ThingButton";
import Zoom from "@/components/Zoom";

export type GallerySlide = { src: string; alt: string; name: string; job: string };
/** The thing each job is known by: its drawing, and its fire if it has one. */
export type JobThings = Record<string, { thing: string; lit?: string }>;

/** A finger that moves less than this far was a tap. */
const SWIPE_PX = 45;

/** The full-size photo is drawn over the page, but React passes on its keys and swipes as if it stood in the gallery. */
const inGallery = (e: { currentTarget: Element; target: EventTarget }) => e.currentTarget.contains(e.target as Node);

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

/** His photos, one at a time, grouped by job. The arrows run through all of them; the small photos and dots are only this job's. */
export default function WorkGallery({ slides, things, intro, label }: { slides: GallerySlide[]; things: JobThings; intro: ReactNode; label: string }) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const go = useCallback((dir: number) => setActive((a) => (a + dir + count) % count), [count]);
  const jobs = [...new Set(slides.map((s) => s.job))];
  const job = slides[active].job;
  const inJob = slides.filter((s) => s.job === job);
  const place = inJob.indexOf(slides[active]) + 1;

  return (
    // On phones the small photos come after the large one, so picking a job shows its photo straight away.
    <div className="grid grid-cols-[minmax(0,1fr)] min-[900px]:grid-cols-[1fr_minmax(0,27rem)] min-[900px]:grid-rows-[1fr_auto_auto_1fr] min-[900px]:gap-x-[72px]">
      <div className="min-[900px]:col-start-1 min-[900px]:row-start-2">
        {intro}
        {jobs.length > 1 && (
          <ul className="things" data-set="jobs">
            {jobs.map((name) => (
              <li key={name}>
                <ThingButton kind="pick" name={name} {...things[name]} isOn={name === job} onPress={() => setActive(slides.findIndex((s) => s.job === name))} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <ul className="order-last mt-8 flex flex-wrap gap-x-2.5 gap-y-4 min-[900px]:order-none min-[900px]:col-start-1 min-[900px]:row-start-3 min-[900px]:mt-5">
        {slides.map((s, i) =>
          s.job === job ? (
            <li key={s.src}>
              <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} aria-label={s.name} className="gallery-chip">
                <Image src={s.src} alt="" fill sizes="80px" className="object-cover" />
                {i === active && (
                  <span className="chip-star">
                    <BrushStar className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            </li>
          ) : null,
        )}
      </ul>

      <div
        className="relative mx-auto mt-12 w-full max-w-[27rem] px-2 sm:px-0 min-[900px]:col-start-2 min-[900px]:row-span-4 min-[900px]:row-start-1 min-[900px]:mt-0 min-[900px]:self-center"
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (!inGallery(e)) return;
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="relative pt-6">
          <div className="frame rotate-[1deg]">
            <span className="gallery-crown" aria-hidden="true">
              <BrushStar className="h-6 w-6 text-lead" />
            </span>
            <div
              className="photo"
              onTouchStart={(e) => {
                if (inGallery(e)) touchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
                {slides.map((s, i) => (
                  <div key={s.src} className="min-w-full" aria-hidden={i !== active} aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${s.job}, ${s.name}`}>
                    <Zoom src={s.src} alt={s.alt} focusable={i === active}>
                      <span className="relative block aspect-[4/5] w-full">
                        <Image src={s.src} alt="" fill className="object-cover" sizes="(min-width: 900px) 432px, 92vw" />
                      </span>
                    </Zoom>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Arrow dir={-1} onClick={() => go(-1)} />
          <Arrow dir={1} onClick={() => go(1)} />
        </div>

        <div className="mt-7 flex flex-col items-center gap-3">
          <div className="-my-[17px] flex justify-center">
            {inJob.map((s) => {
              const i = slides.indexOf(s);
              return (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show ${s.name}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => setActive(i)}
                  className="gallery-dot"
                >
                  <span />
                </button>
              );
            })}
          </div>
          <p className="caption text-center" aria-live="polite">
            <span className="block text-[17px] text-ink">{slides[active].name}</span>
            {job} · {place} of {inJob.length}
          </p>
        </div>
      </div>
    </div>
  );
}
