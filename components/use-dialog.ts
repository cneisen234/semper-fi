"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Keyboard handling for a panel that covers the page (the phone menu, the photo viewer):
// focus moves in when it opens, Tab and Shift+Tab stay inside it, Escape closes it,
// the page behind can't scroll, and focus goes back to whatever opened it.
// `toggleRef` adds a button that sits outside the panel but stays usable while it's
// open (the menu button that turns into the close X) to the Tab loop.
export function useDialog(
  open: boolean,
  onClose: () => void,
  ref: RefObject<HTMLElement | null>,
  toggleRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const panel = ref.current;
    if (!panel) return;
    const opener = document.activeElement as HTMLElement | null;
    const inside = () => [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
    const loop = () => (toggleRef?.current ? [toggleRef.current, ...inside()] : inside());

    // Keep any scroll lock already set (the phone menu under the photo viewer) and restore it.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inside()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = loop();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const here = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (here === first || !items.includes(here!))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (here === last || !items.includes(here!))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      // Back to the opener, unless a link already took the visitor somewhere else.
      if (opener && document.contains(opener) && (document.activeElement === document.body || panel.contains(document.activeElement))) opener.focus();
    };
  }, [open, onClose, ref, toggleRef]);
}
