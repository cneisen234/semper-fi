"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useDialog } from "./use-dialog";

type Props = {
  src: string;
  alt: string;
  /** Off for a slide out of sight: it can't be reached with the keyboard. */
  focusable: boolean;
  children: ReactNode;
};

/** Tap a photo to see it full size. No blur behind it: on Android a blurred layer over the page can stop taking taps. */
export default function Zoom({ src, alt, focusable, children }: Props) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const viewerRef = useRef<HTMLDivElement>(null);
  useDialog(open, close, viewerRef);

  return (
    <>
      <button
        type="button"
        tabIndex={focusable ? 0 : -1}
        aria-label={`View larger: ${alt}`}
        className="zoom-trigger block w-full cursor-zoom-in text-left"
        onClick={() => setOpen(true)}
      >
        {children}
      </button>

      {open &&
        createPortal(
          <div
            ref={viewerRef}
            className="lightbox-in fixed left-0 right-0 top-0 z-[100] flex cursor-zoom-out items-center justify-center bg-ink/94"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="lightbox-close absolute right-4 z-[101] flex h-11 w-11 items-center justify-center rounded-full bg-on-lead/15 text-on-lead hover:bg-on-lead/25"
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
              className="h-auto max-h-[85dvh] w-auto max-w-[min(100%,1024px)] cursor-default rounded-[6px] object-contain"
              sizes="(max-width: 1024px) 100vw, 1024px"
              loading="eager"
            />
          </div>,
          document.body,
        )}
    </>
  );
}
