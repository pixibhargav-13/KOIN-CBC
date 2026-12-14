"use client";

import { useState, type FormEvent } from "react";
import { Bar, Card, TableWrap } from "@/components/ui";
import { toast } from "@/components/toaster";
import { chapters as seed, inrShort, type Chapter } from "@/lib/data";
import { chapterHealth, days, launchChecklist } from "../_data";

/** A chapter created on this screen has no members yet, so it shows as a core group instead of "Watch". */
const healthOf = (c: Chapter) => (c.members === 0 ? { label: "Core group", tone: "chip-info" } : chapterHealth(c));
const slugify = (s: string) => s.toLowerCase().replace(/^chapter\s+/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** "07:30" → "7:30 – 9:00 AM" style label for a 90-minute meeting. */
const slot = (start: string) => {
  const [h, m] = start.split(":").map(Number);
  const fmt = (mins: number) => `${((Math.floor(mins / 60) + 11) % 12) + 1}:${String(mins % 60).padStart(2, "0")}`;
  const end = h * 60 + m + 90;
  return `${fmt(h * 60 + m)} – ${fmt(end)} ${Math.floor(end / 60) % 24 >= 12 ? "PM" : "AM"}`;
};

/** Launch checklist, create-chapter form, and the chapter cards and table it adds to. Local state only. */
export function ChaptersBoard() {
  const [list, setList] = useState<Chapter[]>(seed);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Record<string, boolean>>(
    Object.fromEntries(launchChecklist.map((s) => [s.id, s.done])),
  );
  const count = launchChecklist.filter((s) => done[s.id]).length;
  const ready = count === launchChecklist.length;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const raw = String(f.get("name") || "").trim();
    const city = String(f.get("city") || "").trim();
    const seats = Number(f.get("seats"));
    if (!raw) return setError("Give the chapter a name, for example Chapter Summit.");
    if (!city) return setError("Enter the city the chapter meets in.");
    if (!(seats >= 20 && seats <= 60)) return setError("Seats must be between 20 and 60.");
    const name = /^chapter\s/i.test(raw) ? raw : `Chapter ${raw}`;
    const slug = slugify(name);
    if (!slug || list.some((c) => c.slug === slug)) return setError(`${name} already exists. Choose a different name.`);
    setList((l) => [...l, {
      slug, name, city, area: "Area to be confirmed", venue: "Venue to be confirmed", day: String(f.get("day")), time: slot(String(f.get("time") || "07:30")),
      members: 0, seats, founded: "launch pending", referrals6m: 0, business6m: 0, attendance: 0, president: "Not named yet", openCategories: [],
    }]);
    setError("");
    e.currentTarget.reset();
    toast(`${name} created with ${seats} seats`);
  };

  return (
    <>
    <div className="grid gap-4 lg:grid-cols-2">
      <Card
        title="Launch a new chapter"
        action={
          <span className={`chip ${ready ? "chip-success" : "chip-warning"}`} role="status">
            {ready ? "Ready to launch" : `${count} of ${launchChecklist.length} done`}
          </span>
        }
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm text-mute">
            Core group: Chapter Summit, [AREA 4]. A chapter opens only when every step below is complete.
          </p>
          <ul className="flex flex-col">
            {launchChecklist.map((s) => (
              <li key={s.id} className="border-t border-hairline first:border-t-0">
                <label htmlFor={`launch-${s.id}`} className="flex min-h-11 cursor-pointer items-start gap-3 py-3">
                  <input
                    id={`launch-${s.id}`}
                    type="checkbox"
                    className="mt-0.5 size-5 shrink-0 accent-navy"
                    checked={!!done[s.id]}
                    onChange={(e) => setDone({ ...done, [s.id]: e.target.checked })}
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold">{s.label}</span>
                    <span className="text-[13px] text-mute">{s.hint}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <Card title="Create chapter">
        <form className="flex flex-col gap-4" onSubmit={submit} onChange={() => setError("")} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field" htmlFor="ch-name">
              Chapter name
              <input id="ch-name" name="name" type="text" placeholder="Chapter Summit" autoComplete="off" />
            </label>
            <label className="field" htmlFor="ch-city">
              City
              <input id="ch-city" name="city" type="text" placeholder="[CITY]" autoComplete="off" />
            </label>
            <label className="field" htmlFor="ch-day">
              Meeting day
              <select id="ch-day" name="day" defaultValue="Wednesday">
                {days.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className="field" htmlFor="ch-time">
              Start time
              <input id="ch-time" name="time" type="time" defaultValue="07:30" />
            </label>
            <label className="field" htmlFor="ch-seats">
              Seats
              <input id="ch-seats" name="seats" type="number" inputMode="numeric" min={20} max={60} defaultValue={50} />
            </label>
          </div>
          <p className="text-[13px] text-mute">Meetings run weekly for 90 minutes. A chapter holds 20 to 60 seats, one per category.</p>
          {error && <p className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger" role="alert">{error}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary">Create chapter</button>
            {list.length > seed.length && (
              <span className="chip chip-success" role="status">{list.length - seed.length} added below</span>
            )}
          </div>
        </form>
      </Card>
    </div>

    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {list.map((c) => {
        const h = healthOf(c);
        return (
          <section key={c.slug} className="card card-hover flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <h2 className="text-[17px] font-bold">{c.name}</h2>
                <span className="text-[13px] text-mute">{c.area}, {c.city} · {c.members ? `since ${c.founded}` : c.founded}</span>
              </div>
              <span className={`chip ${h.tone}`}>{h.label}</span>
            </div>
            <Bar label="Seats filled" value={c.members} max={c.seats} detail={`${c.seats - c.members} seats open`} />
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-mute">Meets</dt>
              <dd>{c.day}, {c.time}</dd>
              <dt className="text-mute">Venue</dt>
              <dd>{c.venue}</dd>
              <dt className="text-mute">President</dt>
              <dd>{c.president}</dd>
              <dt className="text-mute">Attendance</dt>
              <dd className="tabular-nums">{c.members ? `${c.attendance}%` : "No meetings yet"}</dd>
            </dl>
          </section>
        );
      })}
    </div>

    <Card title="All chapters" pad={false} action={<span className="text-[13px] text-mute tabular-nums">{list.length} chapters</span>}>
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Chapter</th>
              <th scope="col">Meeting</th>
              <th scope="col">Venue</th>
              <th scope="col">President</th>
              <th scope="col" className="num">Members / seats</th>
              <th scope="col" className="num">Referrals, 6 months</th>
              <th scope="col" className="num">Business, 6 months</th>
              <th scope="col">Health</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => {
              const h = healthOf(c);
              return (
                <tr key={c.slug}>
                  <th scope="row">{c.name}</th>
                  <td className="whitespace-nowrap">{c.day}, {c.time}</td>
                  <td>{c.venue}</td>
                  <td>{c.president}</td>
                  <td className="num">{c.members} / {c.seats}</td>
                  <td className="num">{c.referrals6m}</td>
                  <td className="num">{inrShort(c.business6m)}</td>
                  <td><span className={`chip ${h.tone}`}>{h.label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableWrap>
    </Card>
    </>
  );
}
