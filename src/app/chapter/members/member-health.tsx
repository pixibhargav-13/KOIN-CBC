"use client";

import { useState } from "react";
import { Avatar, Card, DemoNote, Status, TableWrap, TierChip } from "@/components/ui";
import { myChapter } from "@/lib/data";
import { chapterMembers, healthOf, renewalOf, suggestedActions } from "../_data";

const filters = ["All", "At risk", "Watch", "Renewals due"] as const;
type Filter = (typeof filters)[number];

const rows = [...chapterMembers]
  .sort((a, b) => a.score - b.score)
  .map((p) => ({ ...p, health: healthOf(p), renew: renewalOf(p) }));
const matches = (r: (typeof rows)[number], f: Filter) =>
  f === "All" || (f === "Renewals due" ? r.renew.due : r.health === f);
const actionRows = rows.filter((r) => r.health !== "Active" && suggestedActions[r.slug]);

export function MemberHealth() {
  const [filter, setFilter] = useState<Filter>("All");
  const [done, setDone] = useState<string[]>([]);
  const shown = rows.filter((r) => matches(r, filter));

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
      <Card
        pad={false}
        className="order-2 min-w-0 xl:order-1"
      >
        <div className="flex flex-wrap items-center gap-2 p-5" role="group" aria-label="Filter members">
          {filters.map((f) => (
            <button
              key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold ${filter === f ? "border-navy bg-navy text-white" : "border-hairline-input bg-white text-ink-2 hover:border-navy hover:text-navy"}`}
            >
              {f}
              <span className="tabular-nums opacity-80">{rows.filter((r) => matches(r, f)).length}</span>
            </button>
          ))}
        </div>
        <TableWrap>
          <table className="tbl border-t border-hairline">
            <thead>
              <tr>
                <th scope="col">Member</th>
                <th scope="col">Status</th>
                <th scope="col">Role</th>
                <th scope="col">KOIN Score</th>
                <th scope="col" className="num">Referrals given</th>
                <th scope="col" className="num">One-to-ones</th>
                <th scope="col" className="num">Guests</th>
                <th scope="col" className="num">Attendance</th>
                <th scope="col" className="num">Absences</th>
                <th scope="col">Renewal</th>
              </tr>
            </thead>
            <tbody>
              {shown.length === 0 && (
                <tr><td colSpan={10} className="text-mute">No members match this filter.</td></tr>
              )}
              {shown.map((r) => (
                <tr key={r.slug}>
                  <th scope="row">
                    <div className="flex items-center gap-3 whitespace-nowrap">
                      <Avatar name={r.name} size={36} />
                      <div className="flex flex-col">
                        <span>{r.name}</span>
                        <span className="text-[13px] font-normal text-mute">{r.category}</span>
                      </div>
                    </div>
                  </th>
                  <td><Status>{r.health}</Status></td>
                  <td className="whitespace-nowrap text-ink-2">{r.role ?? "Member"}</td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 font-semibold tabular-nums">{r.score}</span>
                      <TierChip score={r.score} />
                    </div>
                  </td>
                  <td className="num">{r.given}</td>
                  <td className="num">{r.oneToOnes}</td>
                  <td className="num">{r.guests}</td>
                  <td className="num">{r.attendance}%</td>
                  <td className="num">{r.absences}</td>
                  <td className="whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span>{r.renew.date}</span>
                      {r.renew.due && <span className="chip chip-warning">Due soon</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <div className="border-t border-hairline p-5">
          <DemoNote>Showing {rows.length} sample members of {myChapter.members}. At risk: score below 50 or 4 or more absences. Watch: score below 65 or 3 absences.</DemoNote>
        </div>
      </Card>

      <Card title="Suggested actions" className="order-1 xl:order-2">
        <ul className="flex flex-col gap-5">
          {actionRows.map((r) => {
            const isDone = done.includes(r.slug);
            return (
              <li key={r.slug} className="flex flex-col gap-2 border-b border-hairline pb-5 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold">{r.name}</span>
                  <Status>{r.health}</Status>
                </div>
                <p className="text-[13px] text-ink-2">{suggestedActions[r.slug]}</p>
                <div className="flex items-center gap-3">
                  <button
                    type="button" className="btn btn-secondary"
                    onClick={() => setDone((d) => (isDone ? d.filter((s) => s !== r.slug) : [...d, r.slug]))}
                  >
                    {isDone ? "Reopen" : "Mark as done"}
                  </button>
                  {isDone && <span className="chip chip-success" role="status">Done</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
