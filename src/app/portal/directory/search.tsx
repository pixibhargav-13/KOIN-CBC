"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar, TierChip } from "@/components/ui";
import { chapterBySlug, chapters, members } from "@/lib/data";

export function DirectorySearch() {
  const [q, setQ] = useState("");
  const [chapter, setChapter] = useState("all");
  const needle = q.trim().toLowerCase();
  const found = members.filter(
    (m) =>
      (chapter === "all" || m.chapter === chapter) &&
      (!needle || [m.name, m.business, m.category].some((s) => s.toLowerCase().includes(needle))),
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="card flex flex-wrap items-end gap-4 p-5">
        <label className="field min-w-[220px] flex-1" htmlFor="d-q">Search
          <input id="d-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try architect, Mehta or packaging" />
        </label>
        <label className="field min-w-[180px]" htmlFor="d-ch">Chapter
          <select id="d-ch" value={chapter} onChange={(e) => setChapter(e.target.value)}>
            <option value="all">All chapters</option>
            {chapters.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <span className="pb-3 text-sm text-mute" role="status">{found.length} members</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {found.map((m, i) => (
          <article key={m.slug} className="card card-hover flex flex-col gap-4 p-5">
            <div className="flex items-start gap-3">
              <Avatar name={m.name} size={48} gold={i % 3 === 1} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h2 className="text-base font-bold">{m.name}</h2>
                <span className="text-sm text-ink-2">{m.business}</span>
                <span className="text-[13px] text-mute">{m.category} · {chapterBySlug(m.chapter)?.name}</span>
              </div>
              <TierChip score={m.score} />
            </div>
            <p className="text-[13px] leading-relaxed text-ink-2"><span className="font-semibold text-ink">Ideal referral:</span> {m.idealReferral}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              <Link href="/portal/referrals" className="btn btn-primary min-h-10 px-4">Give referral</Link>
              <Link href="/portal/one-to-ones" className="btn btn-secondary min-h-10 px-4">Book one-to-one</Link>
              <Link href={`/members/${m.slug}`} className="btn btn-secondary min-h-10 px-4">Profile</Link>
            </div>
          </article>
        ))}
      </div>
      {found.length === 0 && <p className="card p-8 text-center text-sm text-mute">No member matches that search. Try a profession, like &quot;architect&quot;.</p>}
    </div>
  );
}
