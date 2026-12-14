"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/ui";
import { chapterBySlug, chapters, members } from "@/lib/data";

export function MemberDirectory() {
  const [query, setQuery] = useState("");
  const [chapter, setChapter] = useState("");
  const q = query.trim().toLowerCase();
  const shown = members.filter(
    (m) =>
      (!chapter || m.chapter === chapter) &&
      (!q || [m.name, m.business, m.category].some((v) => v.toLowerCase().includes(q))),
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end gap-3">
        <label className="field w-full sm:w-[340px]" htmlFor="dir-search">
          Search by name, business or profession
          <input id="dir-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. architect" />
        </label>
        <label className="field w-full sm:w-[220px]" htmlFor="dir-chapter">
          Chapter
          <select id="dir-chapter" value={chapter} onChange={(e) => setChapter(e.target.value)}>
            <option value="">All chapters</option>
            {chapters.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-sm text-mute" aria-live="polite">
        {shown.length} {shown.length === 1 ? "member" : "members"} shown
      </p>

      {shown.length === 0 ? (
        <div className="card p-8 text-[15px] text-ink-2">
          No member matches that search. Try a profession such as &quot;architect&quot;, or clear the chapter filter.
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((m) => (
            <li key={m.slug}>
              <Link href={`/members/${m.slug}`} className="card card-hover flex h-full items-start gap-3.5 p-5">
                <Avatar name={m.name} size={44} />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-base font-semibold">{m.name}</span>
                  <span className="text-sm text-ink-2">{m.business}</span>
                  <span className="flex flex-wrap gap-1.5 pt-1.5">
                    <span className="chip chip-info">{m.category}</span>
                    <span className="chip chip-neutral">{chapterBySlug(m.chapter)?.name}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
