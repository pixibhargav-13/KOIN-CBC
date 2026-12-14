"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui";

/** Sticky site header: gains a soft shadow once the page scrolls, and collapses to a menu button below `lg`. */
export function HeaderShell({ links }: { links: { href: string; label: string }[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`sticky top-0 z-30 border-b bg-white/95 backdrop-blur transition-shadow duration-200 ${scrolled || open ? "border-hairline shadow-[0_6px_24px_rgba(11,42,91,0.08)]" : "border-transparent"}`}>
      <div className="wrap flex items-center justify-between gap-4 py-3.5">
        <Link href="/" aria-label="KOIN home" onClick={close} className="inline-flex min-h-11 items-center"><Logo size={28} /></Link>

        <nav className="hidden items-center gap-1 text-[15px] font-medium lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center rounded-full px-3 text-ink transition-colors hover:bg-soft hover:text-navy-hover">{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link href="/login" className="link hidden min-h-11 items-center px-1 text-[15px] lg:inline-flex">Sign in</Link>
          <Link href="/signup" className="btn btn-outline hidden xl:inline-flex">Join KOIN</Link>
          <Link href="/visit" onClick={close} className="btn btn-primary">Visit a chapter</Link>
          <button
            type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-hairline-input text-navy transition-colors hover:border-navy lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="site-menu" hidden={!open} className="border-t border-hairline lg:hidden">
        <nav className="wrap pop-in flex flex-col py-3" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className="flex min-h-12 items-center border-b border-hairline text-[16px] font-medium text-ink hover:text-navy-hover">{l.label}</Link>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-4 pb-2">
            <Link href="/login" onClick={close} className="btn btn-secondary">Sign in</Link>
            <Link href="/signup" onClick={close} className="btn btn-outline">Join KOIN</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
