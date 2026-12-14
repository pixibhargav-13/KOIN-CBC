"use client";

import { useState, type FormEvent } from "react";
import { Card, PersonRow, StatGrid, StatTile, Status } from "@/components/ui";
import { toast } from "@/components/toaster";
import { me, membersOf, oneToOnes as seed, suggestedMeets } from "@/lib/data";

const colleagues = membersOf(me.chapter).filter((x) => x.slug !== me.slug);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-12-14" → "14 Dec", without touching the clock. */
const shortDate = (iso: string) => { const [, m, d] = iso.split("-"); return `${Number(d)} ${months[Number(m) - 1]}`; };
const SEED_MET = 17;

/** Suggestions, the one-to-one list and the log form. New entries stay on this screen only. */
export function OneToOnes() {
  const [list, setList] = useState(seed);
  const [form, setForm] = useState({ who: colleagues[0].name, date: "", place: "", topic: "", notes: "" });
  const [error, setError] = useState("");

  const logged = list.filter((o) => o.done).length - seed.filter((o) => o.done).length;
  const booked = list.filter((o) => !o.done);
  const isBooked = (name: string) => booked.some((o) => o.with === name);
  const set = (k: keyof typeof form, v: string) => { setForm((f) => ({ ...f, [k]: v })); setError(""); };

  const book = (name: string) => {
    setList((l) => [{ with: name, when: "Time to be agreed", place: "Request sent on WhatsApp", note: "Waiting for a reply", done: false }, ...l]);
    toast(`One-to-one request sent to ${name}`);
  };

  const log = (e: FormEvent) => {
    e.preventDefault();
    if (!form.date) return setError("Choose the date you met.");
    if (!form.place.trim()) return setError("Say where you met, for example their office or a cafe.");
    const entry = { with: form.who, when: shortDate(form.date), place: form.place.trim(), note: form.topic.trim() || form.notes.trim() || "No notes added.", done: true };
    // Logging a meeting that was booked replaces the booking instead of adding a second row.
    setList((l) => [entry, ...l.filter((o) => o.done || o.with !== form.who)]);
    toast(`One-to-one with ${form.who} saved`);
    setForm({ who: form.who, date: "", place: "", topic: "", notes: "" });
    setError("");
  };

  return (
    <>
      <StatGrid>
        <StatTile label="Done in 6 months" value={String(me.oneToOnes + logged)} note={logged ? `${logged} logged today` : "0.9 a week"} tone={logged ? "success" : "mute"} />
        <StatTile label="Members met" value={`${SEED_MET} of 40`} note={`${40 - SEED_MET} still to meet`} tone="warning" />
        <StatTile label="Booked" value={String(booked.length)} note={booked.length ? booked.map((o) => o.with).join(", ") : "nothing booked"} />
        <StatTile label="Score from one-to-ones" value="17 / 20" note="one a week earns full marks" />
      </StatGrid>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <Card title="Who to meet next">
          <div className="flex flex-col gap-4">
            {suggestedMeets.map((s, i) => (
              <PersonRow
                key={s.name} name={s.name} gold={i % 2 === 1} sub={`${s.category} · ${s.reason}`}
                right={isBooked(s.name)
                  ? <Status tone="chip-info">Requested</Status>
                  : <button type="button" className="btn btn-secondary" onClick={() => book(s.name)} aria-label={`Book a one-to-one with ${s.name}`}>Book</button>}
              />
            ))}
          </div>
        </Card>

        <Card title="Recent and upcoming">
          {list.length === 0 ? (
            <p className="py-4 text-center text-sm text-mute">No one-to-ones yet. Book one from the list on the left.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-hairline">
              {list.map((o, i) => (
                <li key={`${o.with}-${o.when}-${i}`} className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold">{o.with}</span>
                    <span className="flex items-center gap-3">
                      {!o.done && (
                        <button type="button" className="link cursor-pointer text-[13px]" onClick={() => { setList((l) => l.filter((x) => x !== o)); toast(`Booking with ${o.with} cancelled`); }}>Cancel</button>
                      )}
                      <Status tone={o.done ? "chip-success" : "chip-info"}>{o.done ? "Done" : "Booked"}</Status>
                    </span>
                  </div>
                  <span className="text-[13px] text-mute">{o.when} · {o.place}</span>
                  <span className="text-sm text-ink-2">{o.note}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <form id="log" onSubmit={log} noValidate className="card grid scroll-mt-24 gap-4 p-6 md:grid-cols-2">
        <h2 className="text-lg font-bold md:col-span-2">Log a one-to-one</h2>
        <label className="field" htmlFor="o-with">Met with
          <select id="o-with" value={form.who} onChange={(e) => set("who", e.target.value)}>{colleagues.map((x) => <option key={x.slug} value={x.name}>{x.name} · {x.category}</option>)}</select>
        </label>
        <label className="field" htmlFor="o-date">Date<input id="o-date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} /></label>
        <label className="field" htmlFor="o-place">Where<input id="o-place" type="text" placeholder="Their office, a cafe, a site visit" value={form.place} onChange={(e) => set("place", e.target.value)} /></label>
        <label className="field" htmlFor="o-topic">What can you refer to each other?<input id="o-topic" type="text" placeholder="One line each way" value={form.topic} onChange={(e) => set("topic", e.target.value)} /></label>
        <label className="field md:col-span-2" htmlFor="o-notes">Notes (only you two can see these)<textarea id="o-notes" rows={3} value={form.notes} onChange={(e) => set("notes", e.target.value)} /></label>
        {error && <p className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger md:col-span-2" role="alert">{error}</p>}
        <div className="md:col-span-2"><button type="submit" className="btn btn-primary">Save one-to-one</button></div>
      </form>
    </>
  );
}
