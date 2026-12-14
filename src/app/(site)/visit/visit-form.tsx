"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { categoryTree, chapterBySlug, chapters } from "@/lib/data";
import { ProfessionOptions } from "../parts";

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function VisitForm() {
  const asked = useSearchParams().get("chapter") ?? "";
  const [slug, setSlug] = useState(chapterBySlug(asked) ? asked : chapters[0].slug);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateError, setDateError] = useState("");
  const [booked, setBooked] = useState("");

  const chapter = chapterBySlug(slug) ?? chapters[0];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const picked = new Date(`${date}T00:00:00`);
    if (weekdays[picked.getDay()] !== chapter.day) {
      setDateError(`${chapter.name} meets on ${chapter.day}s. Please pick a ${chapter.day}.`);
      return;
    }
    setDateError("");
    setBooked(picked.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  }

  if (booked) {
    return (
      <div className="card flex flex-col gap-4 p-6 sm:p-8" role="status">
        <span className="chip chip-success self-start">Visit booked</span>
        <h2 className="text-[26px] leading-tight font-bold text-navy">See you on {booked}, {name.split(" ")[0]}.</h2>
        <p className="text-[16px] leading-relaxed text-ink-2">
          We have sent the location on WhatsApp to {phone}. {chapter.name} meets at {chapter.venue}, {chapter.area}, {chapter.time}. Please arrive 15 minutes early for open networking.
        </p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] text-ink-2">
          <li>Bring your business cards.</li>
          <li>You will be asked to introduce your business briefly.</li>
          <li>The guest host will meet you at the door.</li>
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href={`/chapters/${chapter.slug}`} className="btn btn-primary">View {chapter.name}</Link>
          <button type="button" className="btn btn-secondary" onClick={() => setBooked("")}>Change booking</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card flex flex-col gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field" htmlFor="visit-chapter">
          Chapter
          <select id="visit-chapter" value={slug} onChange={(e) => { setSlug(e.target.value); setDateError(""); }}>
            {chapters.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name} · {c.day}s</option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor="visit-date">
          Date of visit
          <input
            id="visit-date" type="date" required value={date}
            onChange={(e) => { setDate(e.target.value); setDateError(""); }}
            aria-invalid={dateError ? true : undefined} aria-describedby="visit-date-help"
          />
        </label>
      </div>
      <p id="visit-date-help" className={`-mt-2 text-[13px] ${dateError ? "font-medium text-danger" : "text-mute"}`} role={dateError ? "alert" : undefined}>
        {dateError || `${chapter.name} meets every ${chapter.day}, ${chapter.time}, at ${chapter.venue}, ${chapter.area}.`}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field" htmlFor="visit-name">
          Your name
          <input id="visit-name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="field" htmlFor="visit-business">
          Business name
          <input id="visit-business" type="text" required autoComplete="organization" />
        </label>
        <label className="field" htmlFor="visit-profession">
          Profession
          <select id="visit-profession" required defaultValue="">
            <option value="" disabled>Choose a profession</option>
            <ProfessionOptions tree={categoryTree} />
          </select>
        </label>
        <label className="field" htmlFor="visit-phone">
          WhatsApp number
          <input id="visit-phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <button type="submit" className="btn btn-lg btn-primary">Book my visit</button>
        <span className="text-[13px] text-mute">Free. No payment is taken for a first visit.</span>
      </div>
    </form>
  );
}
