"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, from = "up", className = "" }: {
  children: ReactNode; delay?: number; from?: "up" | "left" | "right" | "scale"; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal reveal-${from} ${shown ? "is-in" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Counts up to `value` when it scrolls into view. Non-numeric text (placeholders) is shown as is. */
export function CountUp({ value, prefix = "", suffix = "", duration = 1400 }: {
  value: number; prefix?: string; suffix?: string; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // With reduced motion the count lands on its final value in a single frame.
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : duration;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / ms);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);

  const shown = Number.isInteger(value) ? Math.round(n).toLocaleString("en-IN") : n.toFixed(1);
  return <span ref={ref} className="tabular-nums">{prefix}{shown}{suffix}</span>;
}

/** Endless horizontal ticker. Pauses on hover; static when reduced motion is on. */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee overflow-hidden ${className}`} aria-label={items.join(", ")}>
      <div className="marquee-track flex w-max gap-3" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="rounded-full border border-hairline bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-ink-2">{t}</span>
        ))}
      </div>
    </div>
  );
}
