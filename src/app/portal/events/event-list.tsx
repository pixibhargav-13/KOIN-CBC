"use client";

import { useState } from "react";
import { Status } from "@/components/ui";
import { toast } from "@/components/toaster";
import { events, inr } from "@/lib/data";

/** Event list with register and cancel. Registrations stay on this screen only. */
export function EventList() {
  const [mine, setMine] = useState<string[]>([]);

  const register = (slug: string, title: string, fee: number) => {
    setMine((m) => [...m, slug]);
    toast(fee ? `Registered for ${title}. ${inr(fee)} is added to your next invoice` : `Registered for ${title}`);
  };
  const cancel = (slug: string, title: string) => {
    setMine((m) => m.filter((s) => s !== slug));
    toast(`Registration cancelled for ${title}`);
  };

  if (events.length === 0) return <p className="card p-8 text-center text-sm text-mute">No events are planned right now. New ones appear here first.</p>;

  return (
    <div className="flex flex-col gap-4">
      {events.map((e) => {
        const going = mine.includes(e.slug);
        const left = e.seats - e.booked - (going ? 1 : 0);
        return (
          <article key={e.slug} className="card card-hover flex flex-wrap items-center gap-5 p-5">
            <div className="flex h-[66px] w-[62px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-navy text-white">
              <span className="text-[11px] tracking-wider">{e.month}</span>
              <span className="font-[family-name:var(--font-display)] text-xl font-bold">{e.dayNum}</span>
            </div>
            <div className="flex min-w-[220px] flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-[17px] font-bold">{e.title}</h2>
                <Status>{e.type}</Status>
              </div>
              <span className="text-sm text-ink-2">{e.place} · {e.who}</span>
              <span className="text-[13px] text-mute tabular-nums" role="status">{left} of {e.seats} seats left</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-[family-name:var(--font-display)] text-lg font-bold tabular-nums">{e.fee ? inr(e.fee) : "Free"}</span>
              {going ? (
                <span className="flex items-center gap-3">
                  <Status>Registered</Status>
                  <button type="button" className="link cursor-pointer text-sm" onClick={() => cancel(e.slug, e.title)}>Cancel</button>
                </span>
              ) : left > 0 ? (
                <button type="button" className="btn btn-primary" onClick={() => register(e.slug, e.title, e.fee)}>Register</button>
              ) : (
                <Status tone="chip-neutral">Full</Status>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
