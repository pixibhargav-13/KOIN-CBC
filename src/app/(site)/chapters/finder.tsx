"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { categoryTree, chapters } from "@/lib/data";
import { ProfessionOptions } from "../parts";

const cities = [...new Set(chapters.map((c) => c.city))];

/** City + profession filter with the chapter cards. `heading` sits beside the fields. */
export function ChapterFinder({ heading, initialProfession = "" }: { heading?: ReactNode; initialProfession?: string }) {
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState(initialProfession);
  const shown = chapters.filter((c) => !city || c.city === city);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          <label className="field w-full sm:w-[180px]" htmlFor="finder-city">
            City
            <select id="finder-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="field w-full sm:w-[240px]" htmlFor="finder-profession">
            Your profession
            <select id="finder-profession" value={profession} onChange={(e) => setProfession(e.target.value)}>
              <option value="">Choose a profession</option>
              <ProfessionOptions tree={categoryTree} />
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {shown.map((c) => {
          const open = c.openCategories.includes(profession);
          return (
            <article key={c.slug} className="card flex flex-col gap-[18px] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[22px] font-bold">
                  <Link href={`/chapters/${c.slug}`} className="hover:text-navy-hover">{c.name}</Link>
                </h3>
                {!profession ? (
                  <span className="chip chip-neutral">Choose your profession</span>
                ) : open ? (
                  <span className="chip chip-success">Your seat is open</span>
                ) : (
                  <span className="chip chip-warning">Seat taken · join waitlist</span>
                )}
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2">
                {c.day}s, {c.time}
                <br />
                {c.venue}, {c.area}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-mute">
                <span><strong className="text-ink">{c.members}</strong> members</span>
                <span><strong className="text-ink">{c.seats - c.members}</strong> open seats</span>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href={`/visit?chapter=${c.slug}`} className={`btn ${profession && !open ? "btn-outline" : "btn-primary"}`}>
                  {profession && !open ? "Join the waitlist" : "Book a guest visit"}
                </Link>
                <Link href={`/chapters/${c.slug}`} className="link inline-flex min-h-11 items-center text-sm">
                  View chapter
                </Link>
              </div>
            </article>
          );
        })}
        {shown.length === 0 && <p className="text-[15px] text-mute">No chapter meets in this city yet.</p>}
      </div>
    </div>
  );
}
