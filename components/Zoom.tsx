"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** false takes the photo out of the tab order (an off-screen slide) */
  focusable?: boolean;
  children: React.ReactNode;
};

// Tap a photo to see it full size. The overlay is portaled into <body> so it
// escapes any parent overflow. The whole midnight backdrop closes it on a tap
// (only a tap on the photo itself is ignored), as do Escape and the close
// button. Sized with dynamic viewport height and safe-area insets so the close
// button never hides behind a phone's toolbars. No backdrop blur: on Android
// Chrome a blurred, portaled fixed layer can stop taking taps.
export default function Zoom({ src, alt, className = "", focusable = true, children }: Props) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    // Keep whatever scroll lock was already set (the phone menu) and restore it.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <div
        role="button"
        tabIndex={focusable ? 0 : -1}
        aria-label={`View larger: ${alt}`}
        className={`cursor-zoom-in ${className}`}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {children}
      </div>

      {open &&
        createPortal(
          <div
            className="lightbox-in fixed left-0 right-0 top-0 z-[100] flex h-screen cursor-zoom-out items-center justify-center"
            style={{
              height: "100dvh",
              padding: "max(1rem, env(safe-area-inset-top)) 1rem max(1rem, env(safe-area-inset-bottom))",
              backgroundColor: "rgba(26, 29, 38, 0.94)",
            }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-4 z-[101] flex h-11 w-11 items-center justify-center rounded-full bg-on-lead/15 text-on-lead hover:bg-on-lead/25"
              style={{ top: "max(1rem, env(safe-area-inset-top))" }}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <Image
              src={src}
              alt={alt}
              width={1536}
              height={2048}
              onClick={(e) => e.stopPropagation()}
              className="h-auto w-auto max-w-full cursor-default rounded-[6px] object-contain"
              style={{ maxWidth: "min(100%, 1024px)", maxHeight: "85dvh" }}
              sizes="(max-width: 1024px) 100vw, 1024px"
              loading="eager"
            />
          </div>,
          document.body,
        )}
    </>
  );
}
