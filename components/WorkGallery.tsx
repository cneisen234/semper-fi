"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { BrushStar } from "@/components/Marks";
import Zoom from "@/components/Zoom";

export type GallerySlide = { src: string; alt: string; name: string; job: string };

// The photo gallery: one of his photos at a time in the site's matted frame,
// with arrows, swipe, arrow keys, dots and a counter, named chips to pick a
// photo, and a tap for full size (components/Zoom.tsx). Slides lazy-load.
// Photos are grouped by job (Chris, 2026-12-17): it runs as one long gallery
// (the arrows cross from one job into the next). A job switcher jumps to a
// job's first photo and follows along as the photos change; the chips under it
// are that job's photos, and the line under the photo names the job.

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
  // the jobs in the order their photos come, each with the index of its first photo
  const jobs = slides.reduce<{ job: string; start: number }[]>((list, s, i) => (list.some((j) => j.job === s.job) ? list : [...list, { job: s.job, start: i }]), []);
  const job = slides[active].job;
  const inJob = slides.filter((s) => s.job === job);
  const place = inJob.indexOf(slides[active]) + 1;

  return (
    // Desktop: the heading, job switcher and chips stack beside the photo, centered on it.
    // Phones: heading and switcher, then the photo, then the chips under it, so picking a
    // job shows its photo straight away.
    <div className="grid grid-cols-[minmax(0,1fr)] min-[900px]:grid-cols-[1fr_minmax(0,27rem)] min-[900px]:grid-rows-[1fr_auto_auto_1fr] min-[900px]:gap-x-[72px]">
      <div className="min-[900px]:col-start-1 min-[900px]:row-start-2">
        {intro}
        {/* The jobs: each jumps to its first photo; the photo showing marks its job */}
        {jobs.length > 1 ? (
          <div className="@container mt-8">
            <div className="gallery-jobs" role="group" aria-label="Jobs">
              {jobs.map((j) => (
                <button key={j.job} type="button" onClick={() => setActive(j.start)} aria-pressed={j.job === job} className="gallery-job">
                  {j.job}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* This job's photos, picked by name */}
      <ul className="order-last mt-8 flex flex-wrap gap-2.5 min-[900px]:order-none min-[900px]:col-start-1 min-[900px]:row-start-3 min-[900px]:mt-5">
        {slides.map((s, i) =>
          s.job === job ? (
            <li key={s.src}>
              <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} className="gallery-chip">
                {/* the photo showing is marked with the star, the way the navbar marks the current page */}
                {i === active ? <BrushStar className="chip-star" /> : null}
                {s.name}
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
                  <div key={s.src} className="min-w-full" aria-hidden={i !== active} aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${s.job}, ${s.name}`}>
                    <Zoom src={s.src} alt={s.alt} focusable={i === active} className="block">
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

        {/* Dots for this job's photos, and which job this is with its place in it */}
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
                  <span style={{ width: i === active ? 22 : 10, background: i === active ? "var(--pop)" : "var(--dot)" }} />
                </button>
              );
            })}
          </div>
          <p className="cond text-center text-[15px] text-stone" aria-live="polite">
            <span className="text-ink">{job}</span> · {place} of {inJob.length}
          </p>
        </div>
      </div>
    </div>
  );
}
