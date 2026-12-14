"use client";

import { useState } from "react";
import { Status } from "@/components/ui";
import { events, inr } from "@/lib/data";

const types = ["All", "Culture", "Business", "Learning"];

export function EventCalendar() {
  const [type, setType] = useState("All");
  const [registered, setRegistered] = useState<string[]>([]);
  const shown = events.filter((e) => type === "All" || e.type === type);

  const toggle = (slug: string) =>
    setRegistered((r) => (r.includes(slug) ? r.filter((s) => s !== slug) : [...r, slug]));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter events by type">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`btn ${type === t ? "btn-primary" : "btn-secondary"}`}>
            {t}
          </button>
        ))}
      </div>

      <ul className="flex flex-col gap-4" aria-live="polite">
        {shown.map((e) => {
          const mine = registered.includes(e.slug);
          const left = e.seats - e.booked - (mine ? 1 : 0);
          return (
            <li key={e.slug} className="card flex flex-wrap items-center gap-x-6 gap-y-4 p-5 sm:p-6">
              <div className="flex h-[62px] w-[58px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-navy text-white">
                <span className="text-[11px] tracking-[1px]">{e.month}</span>
                <span className="font-[family-name:var(--font-display)] text-xl font-bold">{e.dayNum}</span>
              </div>
              <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-[18px] font-bold">{e.title}</h2>
                  <Status>{e.type}</Status>
                </div>
                <span className="text-sm text-mute">{e.date} · {e.place}</span>
                <span className="text-sm text-mute">{e.who}</span>
              </div>
              <dl className="flex gap-8 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[13px] text-mute">Fee</dt>
                  <dd className="font-semibold tabular-nums">{e.fee ? inr(e.fee) : "Free"}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[13px] text-mute">Seats left</dt>
                  <dd className="font-semibold tabular-nums">{left} of {e.seats}</dd>
                </div>
              </dl>
              <div className="flex w-full flex-col gap-1 sm:w-[150px]">
                <button type="button" onClick={() => toggle(e.slug)} aria-pressed={mine} className={`btn w-full ${mine ? "btn-secondary" : "btn-primary"}`}>
                  {mine ? "Cancel" : "Register"}
                  <span className="sr-only"> for {e.title}</span>
                </button>
                {mine && <span className="text-center text-[13px] font-medium text-success" role="status">You are registered</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
