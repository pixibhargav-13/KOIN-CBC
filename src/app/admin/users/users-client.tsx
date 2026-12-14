"use client";

import { useState, type FormEvent } from "react";
import { Card, Status, TableWrap, TierChip } from "@/components/ui";
import { chapterBySlug, chapters, members } from "@/lib/data";
import { assignableRoles, chapterShort, memberStatus, singleSeatRoles } from "../_data";

type Assignment = { role: string; scope: string; term: string };

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (iso: string) => {
  const [y, mo, d] = iso.split("-").map(Number);
  return y && mo && d ? `${d} ${months[mo - 1]} ${y}` : "open";
};
const chapterName = (slug: string) => chapterBySlug(slug)?.name ?? slug;

const initial: Record<string, Assignment> = Object.fromEntries(
  members
    .filter((m) => m.role)
    .map((m) => [m.slug, { role: m.role as string, scope: chapterName(m.chapter), term: "1 Oct 2026 to 31 Mar 2027" }]),
);

export function UsersClient() {
  const [q, setQ] = useState("");
  const [chapter, setChapter] = useState("all");
  const [roles, setRoles] = useState(initial);
  const [who, setWho] = useState(members[0].slug);
  const [role, setRole] = useState(assignableRoles[0]);
  const [scope, setScope] = useState(chapterName(members[0].chapter));
  const [start, setStart] = useState("2027-01-01");
  const [end, setEnd] = useState("2027-06-30");
  const [saved, setSaved] = useState("");

  const needle = q.trim().toLowerCase();
  const rows = members.filter(
    (m) =>
      (chapter === "all" || m.chapter === chapter) &&
      (!needle || [m.name, m.business, m.category, roles[m.slug]?.role ?? ""].some((s) => s.toLowerCase().includes(needle))),
  );
  const atRisk = members.filter((m) => memberStatus(m) === "At risk");
  const scopes = [...chapters.map((c) => c.name), "Region: [CITY]"];

  const pickMember = (slug: string) => {
    setWho(slug);
    const m = members.find((x) => x.slug === slug);
    if (m && role !== "Regional director") setScope(chapterName(m.chapter));
  };
  const pickRole = (r: string) => {
    setRole(r);
    if (r === "Regional director") setScope("Region: [CITY]");
    else if (scope.startsWith("Region")) setScope(chapterName(members.find((x) => x.slug === who)?.chapter ?? ""));
  };

  const assign = (e: FormEvent) => {
    e.preventDefault();
    const next = { ...roles };
    // One President, Vice President and Secretary / Treasurer per chapter: the earlier holder steps down.
    if (singleSeatRoles.includes(role)) {
      for (const slug of Object.keys(next)) if (next[slug].role === role && next[slug].scope === scope) delete next[slug];
    }
    next[who] = { role, scope, term: `${fmt(start)} to ${fmt(end)}` };
    setRoles(next);
    const name = members.find((m) => m.slug === who)?.name;
    setSaved(`${name} is now ${role} for ${scope}, ${fmt(start)} to ${fmt(end)}.`);
  };

  return (
    <>
      {atRisk.length > 0 && (
        <Card title="Needs attention">
          <ul className="flex flex-col gap-3">
            {atRisk.map((m) => (
              <li key={m.slug} className="flex flex-wrap items-center gap-2.5 text-sm">
                <Status>At risk</Status>
                <span className="font-semibold">{m.name}</span>
                <span className="text-mute">
                  {chapterName(m.chapter)} · KOIN Score {m.score} · {m.absences} absences in this window
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card title="All members" pad={false}>
        <div className="grid gap-4 px-5 pb-4 sm:grid-cols-[1fr_240px]">
          <label className="field" htmlFor="user-search">
            Search by name, business, category or role
            <input id="user-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search members" />
          </label>
          <label className="field" htmlFor="user-chapter">
            Chapter
            <select id="user-chapter" value={chapter} onChange={(e) => setChapter(e.target.value)}>
              <option value="all">All chapters</option>
              {chapters.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
        </div>
        <p className="px-5 pb-3 text-[13px] text-mute" role="status">
          Showing {rows.length} of {members.length} members
        </p>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Member</th>
                <th scope="col">Category</th>
                <th scope="col">Chapter</th>
                <th scope="col">Role</th>
                <th scope="col">KOIN Score</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => {
                const a = roles[m.slug];
                return (
                  <tr key={m.slug}>
                    <th scope="row">
                      <span className="flex flex-col gap-0.5">
                        <span>{m.name}</span>
                        <span className="text-[13px] font-normal text-mute">{m.business}</span>
                      </span>
                    </th>
                    <td>{m.category}</td>
                    <td>{chapterShort(chapterName(m.chapter))}</td>
                    <td>
                      {a ? (
                        <span className="flex flex-col gap-0.5">
                          <span>{a.role}</span>
                          <span className="text-xs text-mute">{a.scope.startsWith("Region") ? `${a.scope} · ` : ""}{a.term}</span>
                        </span>
                      ) : (
                        <span className="text-mute">Member</span>
                      )}
                    </td>
                    <td>
                      <span className="flex items-center gap-2">
                        <span className="font-semibold tabular-nums">{m.score}</span>
                        <TierChip score={m.score} />
                      </span>
                    </td>
                    <td><Status>{memberStatus(m)}</Status></td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <th scope="row" colSpan={6} className="font-normal text-mute">No members match this search.</th>
                </tr>
              )}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      <Card title="Assign a role">
        <form className="flex flex-col gap-4" onSubmit={assign}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="field" htmlFor="as-member">
              Member
              <select id="as-member" value={who} onChange={(e) => pickMember(e.target.value)}>
                {members.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
              </select>
            </label>
            <label className="field" htmlFor="as-role">
              Role
              <select id="as-role" value={role} onChange={(e) => pickRole(e.target.value)}>
                {assignableRoles.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
            <label className="field" htmlFor="as-scope">
              Scope
              <select id="as-scope" value={scope} onChange={(e) => setScope(e.target.value)}>
                {scopes.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="field" htmlFor="as-start">
              Term starts
              <input id="as-start" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
            </label>
            <label className="field" htmlFor="as-end">
              Term ends
              <input id="as-end" type="date" value={end} min={start} onChange={(e) => setEnd(e.target.value)} />
            </label>
          </div>
          <p className="text-[13px] text-mute">
            A role is a permission plus a scope for one term. It ends by itself on the term end date; the member keeps their seat.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary">Assign</button>
            {saved && <span className="chip chip-success whitespace-normal" role="status">Assigned: {saved}</span>}
          </div>
        </form>
      </Card>
    </>
  );
}
