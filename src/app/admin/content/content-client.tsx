"use client";

import { useState, type FormEvent } from "react";
import { Card, Status, TableWrap } from "@/components/ui";
import { toast } from "@/components/toaster";
import { events as eventSeed, inr } from "@/lib/data";
import { homeFacts, pageTone, stories as seed } from "../_data";

/** Events table with an inline edit row. Local state only. */
export function EventsTable() {
  const [list, setList] = useState(eventSeed);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState({ title: "", place: "", fee: "", seats: "" });
  const [error, setError] = useState("");

  const open = (e: (typeof eventSeed)[number]) => {
    setEditing(e.slug);
    setDraft({ title: e.title, place: e.place, fee: String(e.fee), seats: String(e.seats) });
    setError("");
  };

  const save = (ev: FormEvent, booked: number) => {
    ev.preventDefault();
    const fee = Number(draft.fee);
    const seats = Number(draft.seats);
    if (!draft.title.trim() || !draft.place.trim()) return setError("An event needs a title and a place.");
    if (!Number.isFinite(fee) || fee < 0) return setError("Fee must be 0 or more. Use 0 for a free event.");
    if (!Number.isInteger(seats) || seats < booked) return setError(`Seats cannot be fewer than the ${booked} already booked.`);
    setList((l) => l.map((x) => (x.slug === editing ? { ...x, title: draft.title.trim(), place: draft.place.trim(), fee, seats } : x)));
    setEditing(null);
    toast(`${draft.title.trim()} updated`);
  };

  return (
    <Card title="Events" pad={false}>
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Event</th>
              <th scope="col">Type</th>
              <th scope="col">Date</th>
              <th scope="col">Place</th>
              <th scope="col" className="num">Fee</th>
              <th scope="col" className="num">Booked / seats</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {list.map((e) =>
              editing === e.slug ? (
                <tr key={e.slug}>
                  <td colSpan={7} className="bg-soft">
                    <form onSubmit={(ev) => save(ev, e.booked)} noValidate className="flex flex-col gap-3">
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr_1fr]">
                        <label className="field" htmlFor="ev-title">Title<input id="ev-title" type="text" value={draft.title} onChange={(x) => setDraft({ ...draft, title: x.target.value })} autoFocus /></label>
                        <label className="field" htmlFor="ev-place">Place<input id="ev-place" type="text" value={draft.place} onChange={(x) => setDraft({ ...draft, place: x.target.value })} /></label>
                        <label className="field" htmlFor="ev-fee">Fee (₹, 0 for free)<input id="ev-fee" type="number" inputMode="numeric" min={0} value={draft.fee} onChange={(x) => setDraft({ ...draft, fee: x.target.value })} /></label>
                        <label className="field" htmlFor="ev-seats">Seats<input id="ev-seats" type="number" inputMode="numeric" min={e.booked} value={draft.seats} onChange={(x) => setDraft({ ...draft, seats: x.target.value })} /></label>
                      </div>
                      {error && <p className="text-[13px] font-medium text-danger" role="alert">{error}</p>}
                      <div className="flex flex-wrap gap-2.5">
                        <button type="submit" className="btn btn-primary min-h-10 px-4">Save event</button>
                        <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => setEditing(null)}>Cancel</button>
                      </div>
                    </form>
                  </td>
                </tr>
              ) : (
                <tr key={e.slug}>
                  <th scope="row" className="min-w-[200px]">{e.title}</th>
                  <td><Status>{e.type}</Status></td>
                  <td>{e.date}</td>
                  <td>{e.place}</td>
                  <td className="num">{e.fee ? inr(e.fee) : "Free"}</td>
                  <td className="num">{e.booked} / {e.seats}</td>
                  <td>
                    <button type="button" className="btn btn-secondary min-h-10 px-4" aria-label={`Edit ${e.title}`} onClick={() => open(e)}>Edit</button>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </TableWrap>
    </Card>
  );
}

/** Stories list with "New story". Local state only. */
export function Stories() {
  const [list, setList] = useState(seed);
  const drafts = list.length - seed.length;

  return (
    <Card
      title="Stories"
      pad={false}
      action={
        <button
          type="button" className="btn btn-secondary"
          onClick={() => setList([{ title: `Untitled story ${drafts + 1}`, author: "Council admin", status: "Draft" }, ...list])}
        >
          New story
        </button>
      }
    >
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Author</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.title}>
                <th scope="row" className="min-w-[220px]">{s.title}</th>
                <td>{s.author}</td>
                <td><span className={`chip ${pageTone[s.status] ?? "chip-neutral"}`}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>
    </Card>
  );
}

/** Home-page facts that replace the bracketed placeholders. Local confirmation only. */
export function HomeFacts() {
  const [saved, setSaved] = useState(false);
  const save = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <Card title="Home page facts">
      <form className="flex flex-col gap-4" onSubmit={save} onChange={() => setSaved(false)}>
        <p className="text-sm text-mute">
          Values in square brackets are placeholders on the public site. Replace each one with a confirmed figure before launch.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homeFacts.map((f) => (
            <label key={f.id} className="field" htmlFor={`fact-${f.id}`}>
              {f.label}
              <input id={`fact-${f.id}`} name={f.id} type={f.id === "phone" ? "tel" : "text"} defaultValue={f.value} autoComplete="off" />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-primary">Save</button>
          {saved && <span className="chip chip-success" role="status">Saved on this screen</span>}
        </div>
      </form>
    </Card>
  );
}
