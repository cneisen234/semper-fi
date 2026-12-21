"use client";

// Site header: the patch and name, four plain links (Kindling navigation rule)
// with the current page marked by a small brush star, and the main action,
// "Contact", which isn't part of the menu. On phones the links move into a
// full-screen menu that locks the page and closes on Escape.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { BrushStar, Patch } from "@/components/Marks";
import { useDialog } from "@/components/use-dialog";
import { mainAction, navLinks, sf } from "@/lib/semper-fi";

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Patch size="sm" className="h-[46px] w-[46px] shrink-0" />
      <span className="block">
        <span className="cast block text-[21px] leading-none">{sf.mark}</span>
        <span className="cond mt-[5px] block text-[10.5px] uppercase leading-none tracking-[0.16em] text-stone">Chimney Service</span>
      </span>
    </span>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const close = useCallback(() => setOpen(false), []);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Focus moves into the menu, Tab stays in it (the X included), Escape closes it.
  useDialog(open, close, menuRef, toggleRef);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="wrap flex h-[80px] items-center justify-between gap-6">
          <Link href="/" onClick={close} aria-label={`${sf.shortName}, home`} className="shrink-0 no-underline">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden min-[960px]:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className="nav-link">
                    {l.label}
                    {isActive(l.href) ? <BrushStar className="nav-star" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href={mainAction.href} onClick={close} aria-current={isActive(mainAction.href) ? "page" : undefined} className="btn btn-sm hidden sm:inline-flex">
              {mainAction.label}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="phone-menu"
              className={`flex h-11 w-11 items-center justify-center rounded-[6px] border-[1.6px] border-ink transition-colors min-[960px]:hidden ${open ? "bg-ink" : "bg-paper"}`}
            >
              <span className="relative block h-3.5 w-5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute left-0 block h-[2px] w-full rounded-full transition-all duration-200"
                    style={{
                      top: i * 6,
                      background: open ? "var(--paper)" : "var(--ink)",
                      opacity: open && i === 1 ? 0 : 1,
                      transform: open ? (i === 0 ? "translateY(6px) rotate(45deg)" : i === 2 ? "translateY(-6px) rotate(-45deg)" : "none") : "none",
                    }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="phone-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-paper transition-opacity duration-300 min-[960px]:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex min-h-full flex-col px-6 pb-10 pt-[108px]">
          <nav aria-label="Main" className="flex-1">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`cast flex items-center gap-3 py-2 text-[34px] no-underline ${isActive(l.href) ? "text-lead" : ""}`}
                  >
                    {l.label}
                    {isActive(l.href) ? <BrushStar className="h-5 w-5 text-lead" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={mainAction.href} onClick={close} aria-current={isActive(mainAction.href) ? "page" : undefined} className="btn mt-8">
              {mainAction.label}
            </Link>
          </nav>
          <div className="mt-10 border-t border-line pt-5 text-stone">
            <p>{sf.town}</p>
          </div>
        </div>
      </div>
    </>
  );
}
